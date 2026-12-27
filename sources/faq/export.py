import os;os.chdir('/home/claude/tiroirs/modele')
exec(open('objets.py').read())
from mathutils.bvhtree import BVHTree
import numpy as np, collections, time
t0=time.time()
rng=np.random.default_rng(3); N=72
u=(np.arange(N)+.5)/N; ph=np.arange(N)*2.399963; H=np.stack([np.sqrt(u)*np.cos(ph),np.sqrt(u)*np.sin(ph),np.sqrt(1-u)],1)
G=collections.defaultdict(list)
for o in OBJ:
    p,s,m_,_=o.name.split('__'); G[int(p)].append((o,s,m_))
FIN={1:.55,2:.8,5:1.2,6:1.2,23:.35,24:.45}
MAXD={1:2.2,2:2.5,3:.6,4:.6,5:2,6:2}
bpy.ops.object.select_all(action='DESELECT') if bpy.context.object else None
for p,L in G.items():
    if p in FIN:
        for o,s,m_ in L:
            bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.triangulate(bm,faces=bm.faces)
            for _ in range(4):
                e=[e for e in bm.edges if e.calc_length()>FIN[p]]
                if not e: break
                bmesh.ops.subdivide_edges(bm,edges=e,cuts=1); bmesh.ops.triangulate(bm,faces=bm.faces)
            sm=[f.smooth for f in bm.faces]; bm.to_mesh(o.data); bm.free(); o.data.set_sharp_from_angle(angle=rad(32))
    V=[];Fs=[];n0=0
    for o,s,m_ in L:
        if m_=='verre': continue
        me=o.data; me.calc_loop_triangles(); W=o.location; V+=[(v.co+W)[:] for v in me.vertices]; Fs+=[[i+n0 for i in t.vertices] for t in me.loop_triangles]; n0+=len(me.vertices)
    bv=BVHTree.FromPolygons(V,Fs); D=MAXD.get(p,.9)
    for o,s,m_ in L:
        me=o.data; W=o.location; ca=me.color_attributes.new('ao','BYTE_COLOR','CORNER'); me.color_attributes.active_color=ca
        cache={}; cn=me.corner_normals; val=np.ones(len(me.loops)*4,'f')
        if m_!='verre':
            for li,l in enumerate(me.loops):
                n=cn[li].vector; k=(l.vertex_index,round(n.x,2),round(n.y,2),round(n.z,2)); a=cache.get(k)
                if a is None:
                    n=Vector(n); t=n.orthogonal().normalized(); b=n.cross(t); q=me.vertices[l.vertex_index].co+W+n*.006; r=random.random()*6.28; cr,sr=cos(r),sin(r); h=0.
                    for x,y,z in H:
                        d=t*(x*cr-y*sr)+b*(x*sr+y*cr)+n*z; hit=bv.ray_cast(q,d,D)
                        if hit[0] is not None: h+=1-(hit[3]/D)**.6*.9
                    a=cache[k]=max(0,1-h/N)
                val[li*4:li*4+3]=a
        ca.data.foreach_set('color',val)
    print(p,round(time.time()-t0),flush=True)
# fusion par (pièce, groupe, matière)
J=collections.defaultdict(list)
for p,L in G.items():
    for o,s,m_ in L: J[(p,s,m_)].append(o)
for (p,s,m_),L in J.items():
    base=L[0].location.copy()
    with bpy.context.temp_override(active_object=L[0],selected_editable_objects=L,object=L[0],selected_objects=L):
        if len(L)>1: bpy.ops.object.join()
    L[0].name=f'{p:02d}__{s}__{m_}'
bpy.ops.wm.save_as_mainfile(filepath='tiroirs.blend')
bpy.ops.export_scene.gltf(filepath='brut.glb',export_yup=False,export_apply=False,export_texcoords=False,export_materials='PLACEHOLDER',export_vertex_color='ACTIVE',export_all_vertex_colors=True,export_animations=False)
print('ok',round(time.time()-t0))
