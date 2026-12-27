import bpy, bmesh, math, sys
from math import pi,cos,sin,radians as rad
from shapely.geometry import Polygon,Point,LineString,MultiPolygon,box
from shapely.ops import unary_union
from shapely import affinity as A
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from mathutils import Matrix,Vector
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene
OBJ=[]
def polar(r,a): return (r*cos(a),r*sin(a))
def disc(x,y,r,n=96): return Point(x,y).buffer(r,quad_segs=n//4)
def ring(x,y,a,b,n=96): return disc(x,y,b,n).difference(disc(x,y,a,n))
def rond(p,r): return p.buffer(-r,quad_segs=8).buffer(2*r,quad_segs=8).buffer(-r,quad_segs=8)
def polys(p):
    if p.is_empty: return []
    return [p] if p.geom_type=='Polygon' else [q for q in p.geoms if q.geom_type=='Polygon' and q.area>1e-4]
def mat(n):
    m=bpy.data.materials.get(n) or bpy.data.materials.new(n); return m
def ajoute(me,part,spin,m,piv=(0,0,0),ang=32):
    for v in me.vertices: v.co-=Vector(piv)
    me.materials.clear(); me.materials.append(mat(m))
    me.polygons.foreach_set('use_smooth',[True]*len(me.polygons)); me.set_sharp_from_angle(angle=rad(ang))
    o=bpy.data.objects.new(f"{part:02d}__{spin}__{m}__{len(OBJ)}",me); o.location=piv; S.collection.objects.link(o); OBJ.append(o); return o
def ext(p,z0,z1,part,spin,m,piv=(0,0,0),ch=.12,res=0,ang=32):
    """polygone(s) shapely -> extrusion chanfreinée (chanfrein vers l'intérieur)"""
    cu=bpy.data.curves.new('c','CURVE'); cu.dimensions='2D'; cu.fill_mode='BOTH'
    h=(z1-z0)/2; ch=min(ch,h*.98); cu.extrude=h-ch; cu.bevel_depth=ch; cu.bevel_resolution=res; cu.offset=-ch
    for q in polys(p):
        q=q.simplify(.004)
        for r in [q.exterior]+list(q.interiors):
            c=list(r.coords)[:-1]
            if len(c)<3: continue
            s=cu.splines.new('POLY'); s.points.add(len(c)-1)
            for i,(x,y) in enumerate(c): s.points[i].co=(x,y,0,1)
            s.use_cyclic_u=True
    o=bpy.data.objects.new('t',cu); S.collection.objects.link(o)
    dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); bpy.data.objects.remove(o)
    bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-4); bmesh.ops.dissolve_degenerate(bm,edges=bm.edges,dist=1e-4)
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free()
    me.transform(Matrix.Translation((0,0,(z0+z1)/2))); return ajoute(me,part,spin,m,(piv[0],piv[1],0),ang)
def tour(prof,x,y,part,spin,m,n=96,ang=32,ferme=False,mod=None):
    """profil (r,z) tourné autour de z"""
    bm=bmesh.new(); L=[]
    for i in range(n):
        a=2*pi*i/n; L.append([bm.verts.new((x+(r*(mod(i,j) if mod else 1))*cos(a),y+(r*(mod(i,j) if mod else 1))*sin(a),z)) for j,(r,z) in enumerate(prof)])
    k=len(prof)
    for i in range(n):
        for j in range(k if ferme else k-1):
            q=[L[i][j],L[(i+1)%n][j],L[(i+1)%n][(j+1)%k],L[i][(j+1)%k]]
            try: bm.faces.new(q)
            except ValueError: pass
    bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5); bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    me=bpy.data.meshes.new('l'); bm.to_mesh(me); bm.free(); return ajoute(me,part,spin,m,(x,y,0),ang)
def tube(pts,r,part,spin,m,piv,res=2):
    cu=bpy.data.curves.new('c','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=res
    s=cu.splines.new('POLY'); s.points.add(len(pts)-1)
    for i,p in enumerate(pts): s.points[i].co=(*p,1)
    o=bpy.data.objects.new('t',cu); S.collection.objects.link(o)
    me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o)
    return ajoute(me,part,spin,m,(piv[0],piv[1],0),60)
# ---- texte
F={k:TTFont(k+'.ttf') for k in ('bod','arc')}
def glyphe(f,ch,n=6):
    t=F[f]; gs=t.getGlyphSet(); g=t.getBestCmap()[ord(ch)]; pen=DecomposingRecordingPen(gs); gs[g].draw(pen); u=t['head'].unitsPerEm
    cs=[];c=[];p0=None
    for op,ar in pen.value:
        if op=='moveTo': c=[ar[0]];p0=ar[0]
        elif op=='lineTo': c.append(ar[0]);p0=ar[0]
        elif op=='qCurveTo':
            pts=list(ar); q=[]
            for i in range(len(pts)-1):
                e=pts[i+1] if i==len(pts)-2 else ((pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2); q.append((pts[i],e))
            for (a,e) in q:
                for k in range(1,n+1):
                    s=k/n; c.append(((1-s)**2*p0[0]+2*s*(1-s)*a[0]+s*s*e[0],(1-s)**2*p0[1]+2*s*(1-s)*a[1]+s*s*e[1]))
                p0=e
        elif op in('closePath','endPath'):
            if len(c)>2: cs.append(c)
    P=Polygon()
    for c in cs: P=P.symmetric_difference(Polygon(c).buffer(0))
    return A.scale(P,1/u,1/u,origin=(0,0)),gs[g].width/u
def texte(f,s,h,ls=0,x=0,y=0):
    out=[];w=0
    for ch in s:
        if ch==' ': w+=.28+ls; continue
        g,a=glyphe(f,ch); out.append(A.translate(g,w,0)); w+=a+ls
    P=unary_union(out); b=P.bounds; P=A.translate(P,-(b[0]+b[2])/2,-(b[1]+b[3])/2); return A.translate(A.scale(P,h,h,origin=(0,0)),x,y)
def arc_texte(f,s,h,R,x,y,a0,ls=.12,sens=-1):
    """texte sur cercle, centré sur l'angle a0 ; sens -1 : lisible de l'extérieur en haut"""
    G=[];w=0
    for ch in s:
        if ch==' ': w+=(.30+ls)*h; continue
        g,a=glyphe(f,ch); G.append((g,w+a*h/2,a)); w+=(a+ls)*h
    out=[]
    for g,c,a in G:
        t=a0+sens*(c-w/2)/R; q=A.translate(A.scale(g,h,h,origin=(0,0)),-a*h/2,-.35*h)
        q=A.rotate(q,math.degrees(t)-90 if sens<0 else math.degrees(t)+90,origin=(0,0)); out.append(A.translate(q,x+R*cos(t),y+R*sin(t)))
    return unary_union(out)
# ---- engrenages
m=.16
def dents(z,r,ph=0):
    ra=r+m*1.0; rf=r-m*1.15; p=2*pi/z; c=[]
    for i in range(z):
        a=ph+i*p
        for f,q in ((-.30,rf),(-.235,r-.25*m),(-.20,r+.35*m),(-.09,ra),(.09,ra),(.20,r+.35*m),(.235,r-.25*m),(.30,rf)): c.append(polar(q,a+f*p))
    return Polygon(c)
