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
def ailette(z,r,w,moy,nb,la,courbe=0,ph=0):
    P=dents(z,r,ph); vide=ring(0,0,moy,r-m*1.15-w,120); bras=[]
    for k in range(nb):
        a=2*pi*k/nb
        L=[polar(moy*.6+(r-moy*.6)*t,a+courbe*t*t) for t in [i/14 for i in range(15)]]
        bras.append(LineString(L).buffer(la/2))
    return P.difference(rond(vide.difference(unary_union(bras)),.16))
def roue(x,y,z,zp,part,spin,z0,ep,w,nb,la,courbe=0,matiere='or',ph=0,pig=(0,0)):
    r=m*z/2; piv=(x,y); T=lambda p:A.translate(p,x,y)
    ext(T(ailette(z,r,w,max(.95,r*.24),nb,la,courbe,ph)),z0,z0+ep,part,spin,matiere,piv,.07)
    tour([(0,z0+ep+.30),(.34,z0+ep+.30),(.42,z0+ep+.22),(.42,z0+ep+.05),(.8,z0+ep+.05),(.88,z0+ep-.03),(.88,z0+ep-.1)],x,y,part,spin,'acier',48)
    if zp:
        rp=m*zp/2; q=Polygon(dents(zp,rp).exterior.coords); ext(T(q),pig[0],pig[1],part,spin,'acier',piv,.05)
    tour([(0,-.6),(.16,-.6),(.16,z0+ep+1.0),(.10,z0+ep+1.15),(0,z0+ep+1.18)],x,y,part,spin,'acier',24)
def rubis(x,y,z,r,part,chaton=True,spin='fixe'):
    if chaton: tour([(r*1.02,z-.05),(r*1.06,z+.10),(r*1.22,z+.16),(r*1.55,z+.16),(r*1.68,z+.06),(r*1.70,z-.2)],x,y,part,spin,'orpoli',56)
    tour([(r*.20,z-.18),(r*.24,z+.0),(r*.42,z-.03),(r*.62,z+.09),(r*.86,z+.10),(r*1.0,z+.02),(r*1.03,z-.2)],x,y,part,spin,'rubis',56,60)
def vis(x,y,z,r,part,a=.4,m_='acier'):
    d=disc(x,y,r,48); f=A.rotate(box(x-r*1.2,y-r*.13,x+r*1.2,y+r*.13),math.degrees(a),origin=(x,y))
    ext(d,z-.05,z+r*.22,part,'fixe',m_,(x,y,0),r*.12)
    ext(d.difference(f),z+r*.2,z+r*.52,part,'fixe',m_,(x,y,0),r*.14)
    tour([(r*1.04,z+.02),(r*1.22,z+.02),(r*1.30,z-.06)],x,y,part,'fixe','orpoli',48)
def dep(p,d,deg): return (p[0]+d*cos(rad(deg)),p[1]+d*sin(rad(deg)))
# ---- implantation
C=(0,0); B=dep(C,m*(72+12)/2,122); T3=dep(C,m*(60+10)/2,24); T4=dep(T3,m*(54+10)/2,-52)
E_=dep(T4,m*(50+8)/2,-128); BAL=(-1.2,-8.7)
v=(BAL[0]-E_[0],BAL[1]-E_[1]); dEB=math.hypot(*v); AN=(E_[0]+v[0]*.50,E_[1]+v[1]*.50); aEB=math.atan2(v[1],v[0])
RES=(-9.3,-1.9)
print('B',B,'T3',T3,'T4',T4,'E',E_,'AN',AN,'dEB',dEB)
# I. platine
trous=[disc(*B,1.0),disc(*C,.7),disc(*T3,.5),disc(*T4,.5),disc(*E_,.5)]
ext(disc(0,0,17.3,240).difference(unary_union(trous)),-1.6,-.7,1,'fixe','platine',ch=.16)
for (p,r) in ((B,6.5),(C,5.4),(T3,4.9),(T4,4.6),(BAL,5.4)): ext(ring(*p,r-.10,r,140).intersection(disc(0,0,16.6,160)),-.72,-.62,1,'fixe','orpoli',ch=.04)
for (p,r) in ((B,.75),(T3,.42),(T4,.42),(E_,.42)): rubis(*p,-.6,r,1)
for a in (68,158,214,262,322,8): vis(*polar(15.9,rad(a)),-.70,.62,1,a)
ext(arc_texte('arc','DOUZE SEMAINES  DOUZE CHAPITRES',.62,15.9,0,0,rad(-62),.22,1),-.74,-.60,1,'fixe','orpoli',ch=.02)
# II. barillet
rB=m*72/2
def TB(p): return A.translate(p,*B)
ext(TB(dents(72,rB)),.35,.95,2,'barillet','or',B,.07)
tour([(1.35,1.9),(1.45,2.02),(4.75,2.02),(4.95,1.86),(4.95,.9)],*B,2,'barillet','barillet',128)
ext(TB(ring(0,0,4.35,4.52,160).union(ring(0,0,2.55,2.66,120))),2.0,2.09,2,'barillet','orpoli',B,.03)
ext(arc_texte('arc','HAUTE PRÉCISION',.66,3.44,*B,rad(90),.24),2.0,2.11,2,'barillet','orpoli',B,.02)
ext(arc_texte('arc','CALIBRE HP 12',.66,3.44,*B,rad(-90),.24,1),2.0,2.11,2,'barillet','orpoli',B,.02)
cl=Polygon([(q*cos(rad(k*10)),q*sin(rad(k*10))) for k,q in enumerate([1.55 if k%2 else 1.22 for k in range(36)])]); ext(TB(cl),1.95,2.45,2,'barillet','acier',B,.06)
tour([(0,2.95),(.5,2.95),(.6,2.85),(.6,2.4)],*B,2,'barillet','acier',40)
# III a VI. rouages
roue(*C,60,12,3,'centre',1.55,.42,.55,5,.42,.35,'or',0,(.35,1.0))
roue(*T3,54,10,4,'troisieme',.45,.40,.50,5,.38,-.35,'rose',0,(1.45,2.1))
roue(*T4,50,10,5,'seconde',1.55,.40,.48,4,.36,.0,'or',0,(.35,.95))
# échappement : 15 dents à talon
def club(R):
    c=[];z=15;p=2*pi/z
    for i in range(z):
        a=i*p
        for f,q in ((0,R*.76),(.30,R*.80),(.52,R*.90),(.60,R*.985),(.74,R),(.72,R*.94),(.66,R*.80),(.80,R*.765)): c.append(polar(q,a+f*p))
    return Polygon(c)
Rech=2.75
P=club(Rech); P=P.difference(rond(ring(0,0,.62,Rech*.66,90).difference(unary_union([LineString([(0,0),polar(Rech,2*pi*k/4)]).buffer(.13) for k in range(4)])),.10))
ext(A.translate(P,*E_),.55,.85,6,'echappement','acier',E_,.05)
tour([(0,1.3),(.3,1.3),(.36,1.22),(.36,.8)],*E_,6,'echappement','orpoli',32)
ext(A.translate(dents(8,m*4),*E_),1.35,2.1,6,'echappement','acier',E_,.04)
tour([(0,-.6),(.13,-.6),(.13,2.6),(0,2.65)],*E_,6,'echappement','acier',20)
# VII. ancre
def rot(p): return A.translate(A.rotate(p,math.degrees(aEB),origin=(0,0)),*AN)
br=LineString([(-1.55,1.75),(-.75,1.15),(0,.2),(-.75,-1.15),(-1.55,-1.75)]).buffer(.26,join_style=1)
tige=Polygon([(0,-.34),(2.1,-.15),(2.1,.15),(0,.34)]); fo=Polygon([(2.0,-.18),(2.45,-.5),(2.95,-.48),(2.72,-.16),(2.72,.16),(2.95,.48),(2.45,.5),(2.0,.18)])
ext(rot(rond(unary_union([br,tige,fo,disc(0,0,.62)]),.07)),.55,.90,7,'ancre','acier',AN,.06)
for s in (1,-1): ext(rot(A.rotate(box(-2.35,s*1.72-.17,-1.35,s*1.72+.17),s*-14,origin=(-1.5,s*1.72))),.50,.82,7,'ancre','rubis',AN,.04)
tour([(0,1.55),(.14,1.55),(.2,1.5),(.2,-.6)],*AN,7,'ancre','acier',20)
# VIII. grand pont
z0,z1=2.75,3.75
base=disc(0,0,14.35,240)
base=base.difference(disc(BAL[0],BAL[1],7.3,160)).difference(disc(-11.2,-5.0,7.4,160)).difference(box(-20,-20,20,-10.5))
def fen(p,a,b,bras,l=.62):
    w=ring(*p,a,b,160)
    return w.difference(unary_union([LineString([p,dep(p,b+1,d)]).buffer(l,cap_style=2) for d in bras]))
V=[fen(B,1.75,5.05,(32,212),.75),fen(C,1.45,4.5,(200,320,80),.6),fen(T3,1.15,3.6,(60,300),.52),fen(T4,1.05,3.4,(10,130),.5)]
gp=base.difference(unary_union(V)); gp=rond(gp,.34); gp=max(polys(gp),key=lambda q:q.area)
ext(gp,z0,z1,8,'fixe','pont',ch=.26,ang=20)
ext(ring(0,0,13.55,13.65,240).intersection(gp.buffer(-.55)),z1-.02,z1+.05,8,'fixe','orpoli',ch=.02)
for (p,r) in ((B,.82),(C,.62),(T3,.48),(T4,.48)): rubis(*p,z1,r,8)
for a in (104,154,30,3,-28):
    p=polar(13.0,rad(a))
    if gp.contains(Point(p).buffer(.6)): vis(*p,z1-.02,.58,8,a*1.7)
ext(arc_texte('arc','TRADING FAMILY',.62,12.05,0,0,rad(66),.42).intersection(gp.buffer(-.3)),z1-.02,z1+.06,8,'fixe','noir',ch=.015)
# pont d'échappement (petit)
pe=rond(LineString([dep(E_,3.9,-20),E_,dep(E_,3.7,-120)]).buffer(.62),.2).union(disc(*dep(E_,3.9,-20),.95)).union(disc(*dep(E_,3.7,-120),.95)).union(disc(*E_,1.05))
ext(rond(pe,.18),2.7,3.35,8,'fixe','pont',ch=.18,ang=20); rubis(*E_,3.35,.42,8); vis(*dep(E_,3.9,-20),3.33,.5,8,.8); vis(*dep(E_,3.7,-120),3.33,.5,8,2.1)
# IX. balancier-spiral
zb=4.3; Rb=4.55
br=[LineString([(0,0),polar(Rb-.2,2*pi*k/4+.3)]).buffer(.17) for k in range(4)]
J=rond(unary_union([ring(0,0,Rb-.52,Rb,200),disc(0,0,.75)]+br),.10); ext(A.translate(J,*BAL),zb,zb+.62,9,'balancier','rose',BAL,.09)
for k in range(16):
    a=2*pi*k/16+.1; c,s=polar(1,a); me_=[]
    cu=[(Rb-.02,0),(Rb+.34,0)]
    bm=bmesh.new(); M=Matrix.Translation((BAL[0]+c*(Rb+.16),BAL[1]+s*(Rb+.16),zb+.31))@Matrix.Rotation(a,4,'Z')@Matrix.Rotation(pi/2,4,'Y')
    bmesh.ops.create_cone(bm,cap_ends=True,segments=20,radius1=.20,radius2=.20,depth=.38,matrix=M); bmesh.ops.bevel(bm,geom=[e for e in bm.edges if len(e.link_faces)==2 and e.calc_face_angle(0)>1],offset=.035,segments=1,affect='EDGES')
    me=bpy.data.meshes.new('s'); bm.to_mesh(me); bm.free(); ajoute(me,9,'balancier','orpoli',(*BAL,0))
sp=[]; N=1100; tours=10.5
for i in range(N+1):
    t=i/N; r=.62+(2.95-.62)*t; a=t*tours*2*pi; sp.append((BAL[0]+r*cos(a),BAL[1]+r*sin(a),zb+1.05))
tube(sp,.034,9,'spiral','bleu',BAL,1)
tour([(0,zb+1.75),(.2,zb+1.75),(.5,zb+1.3),(.5,zb+.6)],*BAL,9,'balancier','acier',32); tour([(0,.2),(.12,.2),(.12,zb+2.4),(0,zb+2.5)],*BAL,9,'balancier','acier',20)
# X. pont du balancier
zc=6.0; L=[(BAL[0]-7.4,BAL[1]-2.3),(BAL[0]-4.6,BAL[1]-.6),(BAL[0]-2.2,BAL[1]-.05),BAL,(BAL[0]+2.2,BAL[1]-.05),(BAL[0]+4.6,BAL[1]-.6),(BAL[0]+7.4,BAL[1]-2.3)]
def lisse(L,n=14):
    o=[]
    for i in range(len(L)-1):
        p0=L[max(0,i-1)];p1=L[i];p2=L[i+1];p3=L[min(len(L)-1,i+2)]
        for k in range(n):
            t=k/n; o.append(tuple(.5*((2*p1[d])+(-p0[d]+p2[d])*t+(2*p0[d]-5*p1[d]+4*p2[d]-p3[d])*t*t+(-p0[d]+3*p1[d]-3*p2[d]+p3[d])*t**3) for d in (0,1)))
    return o+[L[-1]]
LL=lisse(L); n=len(LL); bl=unary_union([Point(p).buffer(.50+.42*abs(2*i/(n-1)-1)**2.2) for i,p in enumerate(LL)]+[LineString(LL).buffer(.5),disc(*BAL,1.35)])
pb=rond(unary_union([bl,disc(*L[0],1.25),disc(*L[-1],1.25)]),.45)
ext(pb,zc,zc+.85,10,'fixe','noirpoli',ch=.24,ang=20)
rubis(*BAL,zc+.85,.52,10); vis(*L[0],zc+.83,.62,10,.5); vis(*L[-1],zc+.83,.62,10,1.9)
for q in (L[0],L[-1]): tour([(.95,zc+.1),(.95,-.7)],*q,10,'fixe','noirpoli',40)
# raquette
rq=rond(unary_union([ring(*BAL,1.55,1.85,90),A.rotate(Polygon([(BAL[0]-.16,BAL[1]+1.7),(BAL[0]+.16,BAL[1]+1.7),(BAL[0]+.05,BAL[1]+3.6),(BAL[0]-.05,BAL[1]+3.6)]),-28,origin=BAL)]),.04); ext(rq,zc+.80,zc+1.0,10,'fixe','orpoli',ch=.05)
# XI. cadran
za=5.2
ext(ring(0,0,14.6,17.95,240),za,za+.45,11,'fixe','cadran',ch=.10)
ext(unary_union([ring(0,0,14.72,14.80,240),ring(0,0,17.72,17.80,240)]),za+.43,za+.50,11,'fixe','orpoli',ch=.02)
RN=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI']
for i,s in enumerate(RN):
    a=pi/2-2*pi*i/12; t=texte('bod',s,2.25,.035); b=t.bounds; w=b[2]-b[0]; t=A.scale(t,min(1,2.9/w),1,origin=(0,0))
    bas=3<=i<=9 and i not in(3,9); t=A.rotate(t,math.degrees(a)-90+(180 if bas else 0),origin=(0,0)); t=A.translate(t.buffer(.04,join_style=2),*polar(16.05,a))
    ext(t,za+.40,za+.98,11,f'n{i or 12:02d}','chiffre',(*polar(16.05,a),0),.10)
for k in range(60):
    a=2*pi*k/60; g=k%5==0; ext(LineString([polar(17.12 if not g else 17.0,a),polar(17.6,a)]).buffer(.028 if not g else .07,cap_style=2),za+.43,za+.53,11,'fixe','orpoli',ch=.015)
# réserve de marche
ext(disc(*RES,3.35,140),za-.55,za-.15,11,'fixe','cadran',ch=.10); ext(ring(*RES,3.2,3.42,140),za-.35,za+.08,11,'fixe','orpoli',ch=.09)
for k in range(25):
    a=rad(225-270*k/24); g=k%6==0; ext(LineString([(RES[0]+(2.35 if g else 2.55)*cos(a),RES[1]+(2.35 if g else 2.55)*sin(a)),(RES[0]+2.85*cos(a),RES[1]+2.85*sin(a))]).buffer(.055 if g else .025,cap_style=2),za-.17,za-.07,11,'fixe','orpoli',ch=.012)
ext(texte('arc','RÉSERVE',.42,.16,RES[0],RES[1]-1.25),za-.17,za-.09,11,'fixe','orpoli',ch=.01)
ai=Polygon([(-.55,-.12),(-.2,-.09),(2.45,-.02),(2.45,.02),(-.2,.09),(-.55,.12)]); ext(A.translate(ai.union(disc(0,0,.26)),*RES),za+.02,za+.2,11,'reserve','orpoli',(*RES,0),.05)
# XII. aiguilles, lunette
def feuille(L,w,q):
    n=26; h=[(q+(L-q)*t, w*sin(pi*min(1,t**.62))**.9*(1-t*.15)+.035) for t in [i/n for i in range(n+1)]]
    P=Polygon(h+[(x,-y) for x,y in reversed(h)]); i=P.buffer(-.17); i=i.intersection(box(q+.9,-3,L*.72,3))
    return unary_union([P.difference(i),LineString([(-q*1.4,0),(q+.3,0)]).buffer(.13)])
for (nom,Lg,w,z) in (('heure',8.6,.95,7.35),('minute',13.6,.78,7.95)):
    ext(feuille(Lg,w,1.5).union(disc(0,0,.92 if nom=='heure' else .74)),z,z+.34,12,nom,'aiguille',ch=.15,ang=15)
tour([(0,8.75),(.28,8.75),(.42,8.6),(.42,3.6)],0,0,12,'fixe','orpoli',40)
fl=lambda i,j: 1+(.0032 if (i%4 in(0,1)) else -.0032) if j in(5,6) else 1
tour([(17.7,5.9),(17.95,6.35),(18.6,6.95),(19.2,7.05),(19.55,6.8),(20.15,6.2),(20.35,5.0),(20.2,4.7),(18.0,4.7),(17.7,5.9)],0,0,12,'fixe','lunette',480,24,False,fl)
# boîtier (0) : carrure, couronne
tour([(17.7,4.6),(20.1,4.6),(20.4,4.3),(20.4,-1.6),(20.0,-2.2),(17.6,-2.2),(17.45,-1.8),(17.45,4.3),(17.7,4.6)],0,0,0,'fixe','lunette',280,24)
def cour():
    bm=bmesh.new(); n=36; pr=[(0,0),(1.9,0),(2.05,.12),(2.05,1.9),(1.85,2.2),(0,2.35)]; L=[]
    for i in range(n*2):
        a=pi*i/n; k=1+(.03 if i%2 else -.03); L.append([bm.verts.new((20.7+z,(r*(k if 1.95<r else 1))*cos(a),1.35+(r*(k if 1.95<r else 1))*sin(a))) for r,z in pr])
    for i in range(n*2):
        for j in range(len(pr)-1): bm.faces.new([L[i][j],L[(i+1)%(2*n)][j],L[(i+1)%(2*n)][j+1],L[i][j+1]])
    bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); me=bpy.data.meshes.new('k'); bm.to_mesh(me); bm.free(); ajoute(me,0,'couronne','lunette',(0,0,1.35),25)
cour()
# fusion par (pièce, rotation, matière)
G={}
for o in OBJ: G.setdefault(tuple(o.name.split('__')[:3]),[]).append(o)
tot=0
for k,l in G.items():
    piv=l[0].location.copy() if k[1]!='fixe' else Vector((0,0,0)); bm=bmesh.new()
    for o in l:
        me=o.data; me.transform(Matrix.Translation(o.location-piv))
    ctx=bpy.context.copy(); ctx['active_object']=l[0]; ctx['selected_editable_objects']=l; ctx['selected_objects']=l
    for o in l: o.location=piv
    if len(l)>1:
        with bpy.context.temp_override(**ctx): bpy.ops.object.join()
    l[0].name='__'.join(k); l[0].data.calc_loop_triangles(); tot+=len(l[0].data.loop_triangles)
print('objets',len(G),'triangles',tot)
bpy.ops.wm.save_as_mainfile(filepath='calibre.blend')
import json; json.dump(dict(B=B,T3=T3,T4=T4,E=E_,AN=AN,BAL=BAL,RES=RES,aEB=aEB),open('pivots.json','w'))
