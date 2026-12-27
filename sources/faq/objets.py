exec(open('tour_t.py').read()); exec(open('engr.py').read().split('\n',1)[1] if open('engr.py').read().startswith('    return') else open('engr.py').read())
T=lambda x=0,y=0,z=0: Matrix.Translation((x,y,z))
def tz(part,spin,m,prof,x=0,y=0,n=64,mod=None,ang=32): return tour(prof,x,y,part,spin,m,n,ang,mod=mod)
def gras(p,e): return p.buffer(e,quad_segs=3)
# ---- 21 la cloche : l'argent reste sous verre (repère debout, z vers le haut)
p=21
tz(p,'fixe','laque',[(0,-1.10),(1.32,-1.10),(1.38,-1.05),(1.38,-.96),(1.30,-.90),(1.24,-.86),(0,-.86)],n=96)
tz(p,'fixe','orpoli',[(1.24,-.90),(1.27,-.84),(1.25,-.78),(1.18,-.76),(1.10,-.80),(1.10,-.88)],n=96)
piles=[(-.42,.10,9),(.40,.30,6),(.10,-.46,4)]
for (x,y,n) in piles:
    for k in range(n):
        z=-.855+k*.135; dx,dy=.02*sin(k*2.3),.02*cos(k*3.1)
        tz(p,'pieces','or',[(0,z+.085),(.33,z+.085),(.345,z+.12),(.405,z+.12),(.42,z+.105),(.42,z+.015),(.405,z),(0,z)],x+dx,y+dy,48,mod=lambda i,j:.985 if (j in(4,5) and i%2) else 1)
    z=-.855+(n-1)*.135
    ext(gras(texte('bod','TF',.30,.02,x,y),.008),z+.08,z+.112,p,'pieces','orpoli',ch=.004)
o=tz(p,'pieces','or',[(0,.085),(.33,.085),(.345,.12),(.405,.12),(.42,.105),(.42,.015),(.405,0),(0,0)],0,0,72,mod=lambda i,j:.985 if (j in(4,5) and i%2) else 1); tr(o,T(.78,-.30,-.62)@R(72,'X')@R(20,'Z'))
prof=[(1.10,-.84),(1.10,.10)]+[(1.10*cos(t),.10+1.02*sin(t)) for t in [i*pi/2/14 for i in range(1,14)]]+[(.10,1.12)]
tz(p,'verre','verre',prof+[(r-.035 if r>.12 else r,z-.03) for r,z in reversed(prof)],n=72,ang=60)
tz(p,'verre','orpoli',[(0,1.44),(.10,1.43),(.16,1.36),(.17,1.29),(.12,1.21),(.07,1.18),(.10,1.14),(.16,1.11),(.16,1.08),(0,1.08)],n=32,ang=50)
# ---- 22 le sablier
p=22
for s in(-1,1):
    tz(p,'fixe','laque',[(0,s*1.22),(.98,s*1.22),(1.04,s*1.17),(1.04,s*1.06),(.98,s*1.01),(0,s*1.01)],n=96)
    tz(p,'fixe','orpoli',[(.60,s*1.00),(.66,s*.98),(.66,s*.92),(.58,s*.90),(.50,s*.92),(.50,s*1.00)],n=64)
    tz(p,'fixe','orpoli',[(0,s*1.245),(.70,s*1.245),(.74,s*1.225),(.74,s*1.20)],n=64)
for k in range(4):
    a=rad(45+90*k);x,y=polar(.80,a)
    tz(p,'fixe','orpoli',[(.05,-1.02),(.09,-.98),(.10,-.88),(.055,-.80),(.055,-.55),(.075,-.40),(.10,-.12),(.13,0),(.10,.12),(.075,.40),(.055,.55),(.055,.80),(.10,.88),(.09,.98),(.05,1.02)],x,y,20,ang=60)
g=[(.50,-.95),(.60,-.80),(.62,-.62),(.55,-.40),(.38,-.20),(.16,-.07),(.055,0),(.16,.07),(.38,.20),(.55,.40),(.62,.62),(.60,.80),(.50,.95)]
from scipy.interpolate import CubicSpline
import numpy as np
cs=CubicSpline([q[1] for q in g],[q[0] for q in g]); prof=[(float(cs(z)),float(z)) for z in np.linspace(-.95,.95,44)]
tz(p,'verre','verre',prof,n=56,ang=80)
json_sab=[(round(r-.03,4),round(z,4)) for r,z in prof]
# ---- 23 le carnet ouvert (à plat, face +z, texte droit)
p=23
def pave(poly_xz,y0,y1,part,spin,m,ch=.02):
    o=ext(poly_xz,y0,y1,part,spin,m,ch=ch); return tr(o,Matrix(((1,0,0,0),(0,0,-1,0),(0,1,0,0),(0,0,0,1))))
ext(rect(0,0,3.22,2.26,.08),-.20,-.12,p,'fixe','cuir',ch=.03,res=1)
ext(rect(0,0,.30,2.26,.02),-.215,-.11,p,'fixe','cuir',ch=.03,res=1)
for sx in(-1,1):
    c=[(sx*.02,-.10)]+[(sx*(.02+1.47*t),-.10+.24*math.sin(min(1,t*3.2)*pi/2)*(1-.42*t)) for t in [i/20 for i in range(21)]]+[(sx*1.49,-.115)]
    pave(Polygon(c).buffer(0),-1.05,1.05,p,'fixe','papier',.012)
    for sy in(-1,1):
        q=Polygon([(0,0),(-.42*sx,0),(0,-.42*sy)]); ext(A.translate(q,sx*1.625,sy*1.145),-.205,-.09,p,'fixe','orpoli',ch=.02)
for k in range(5):
    ext(rect(1.50,.80-.40*k,.24,.26,.05),.015,.045,p,f'signet{k+1}','or',ch=.012)
tube([(0,1.1,.03),(.02,.6,.13),(-.01,0,.13),(.03,-.7,.12),(.06,-1.12,.0),(.10,-1.35,-.16),(.16,-1.55,-.22)],.028,p,'fixe','cire',(0,0,0))
# ---- 24 l'enveloppe cachetée
p=24
ext(rect(0,0,2.9,1.92,.05),-.05,.0,p,'fixe','papier',ch=.015)
ext(Polygon([(-1.44,-.95),(-1.44,.93),(-.02,-.10)]).buffer(-.005),.0,.018,p,'fixe','papier',ch=.006)
ext(Polygon([(1.44,-.95),(1.44,.93),(.02,-.10)]).buffer(-.005),.0,.018,p,'fixe','papier',ch=.006)
ext(rond(Polygon([(-1.44,-.95),(1.44,-.95),(.10,.14),(-.10,.14)]),.05),.016,.036,p,'fixe','papier',ch=.007)
o=ext(rond(Polygon([(-1.45,0),(1.45,0),(.10,-1.16),(-.10,-1.16)]),.05),.0,.022,p,'rabat','papier',(0,0),ch=.008); o.location=(0,.955,.034)
import random; random.seed(4)
ph=[random.random()*6 for _ in range(5)]
cire=Polygon([polar(.36*(1+.045*sin(2*a+ph[0])+.035*sin(3*a+ph[1])+.02*sin(7*a+ph[2])),a) for a in [i*2*pi/90 for i in range(90)]])
o=ext(cire,.0,.085,p,'sceau','cire',ch=.035,res=3,ang=60); o.location=(0,-.17,.05)
o=ext(ring(0,0,.235,.262,72),.075,.112,p,'sceau','cire',ch=.012); o.location=(0,-.17,.05)
o=ext(gras(texte('bod','TF',.24,.03),.008),.078,.115,p,'sceau','cire',ch=.004); o.location=(0,-.17,.05)
# ---- 25 le chronomètre
p=25
tz(p,'fixe','orpoli',[(0,-.24),(.95,-.24),(1.18,-.16),(1.26,-.02),(1.26,.08),(1.20,.17),(1.10,.20),(1.05,.17),(1.04,.08)],n=120,ang=40)
tz(p,'fixe','email',[(0,.085),(1.05,.085),(1.05,.04)],n=96)
U=[]
for k in range(60):
    a=k*2*pi/60; L=.15 if k%5==0 else .07; w=.022 if k%5==0 else .010
    U.append(LineString([polar(1.0-L,a),polar(1.0,a)]).buffer(w/2,cap_style=2))
ext(unary_union(U),.08,.098,p,'fixe','noirpoli',ch=.003)
for i,t in enumerate(['24','48','72']):
    a=rad(90-120*(i+1)); x,y=polar(.70,a); ext(gras(texte('bod',t,.25,.03,x,y),.006),.08,.10,p,'fixe','noirpoli',ch=.002)
ext(unary_union([LineString([(0,-.30),(0,.86)]).buffer(.012),LineString([(0,-.34),(0,-.16)]).buffer(.045),disc(0,0,.07,32)]),.13,.155,p,'aiguille','cire',ch=.006)
tz(p,'aiguille','orpoli',[(0,.19),(.035,.185),(.05,.165),(.05,.12)],n=24)
o=tz(p,'poussoir','orpoli',[(0,.42),(.16,.41),(.20,.38),(.20,.14),(.16,.11),(.10,.09),(.10,-.1),(0,-.1)],n=60,mod=lambda i,j:.93 if j in(2,3) and i%3==0 else 1); tr(o,R(-90,'X')); o.location=(0,1.27,.02)
for s in(-1,1):
    o=tz(p,'fixe','orpoli',[(0,.30),(.09,.29),(.11,.26),(.11,.12),(.06,.10),(.06,-.1)],n=28); tr(o,Matrix.Rotation(rad(-38*s),4,'Z')@T(0,1.24,.02)@R(-90,'X'))
tube([(.30*cos(t),1.62+.30*sin(t),.02) for t in [rad(-60+300*i/40) for i in range(41)]],.045,p,'fixe','orpoli',(0,0,0))
tz(p,'verre','verre',[(1.06,.17),(1.0,.23),(.7,.285),(.35,.305),(0,.31)],n=72,ang=80)
# ---- 26 la médaille en quatre quarts
p=26
for k in range(4):
    q=Polygon([(0,0)]+[polar(2,rad(90*k+1.0+88*i/24)) for i in range(25)])
    d=(0,0); s=f'quart{k+1}'
    ext(ring(0,0,.36,1.30,160).intersection(q),-.10,.08,p,s,'orpoli',ch=.03,res=1)
    for r0,r1,h in((1.16,1.27,.13),(.98,1.01,.105),(.80,.83,.105),(.62,.65,.105),(.40,.47,.12)): ext(ring(0,0,r0,r1,160).intersection(q),.07,h,p,s,'or',ch=.012)
    ext(unary_union([LineString([polar(.50,rad(90*k+4+82*i/10)),polar(1.13,rad(90*k+4+82*i/10))]).buffer(.012) for i in range(11)]),.07,.096,p,s,'or',ch=.004)
ext(disc(0,0,.35,72),-.10,.14,p,'coeur','laque',ch=.04,res=1); ext(gras(texte('bod','TF',.29,.03),.010),.13,.165,p,'coeur','or',ch=.004); ext(ring(0,0,.28,.33,72),.13,.17,p,'coeur','orpoli',ch=.012)
# ---- 27 l'engrenage en retard
p=27
def ailette2(z,r,w,moy,nb,la,courbe,ph):
    P=dents(z,r,ph); vide=ring(0,0,moy,r-m*1.15-w,120); bras=[LineString([polar(moy*.6+(r-moy*.6)*t,2*pi*k/nb+courbe*t*t) for t in [i/14 for i in range(15)]]).buffer(la/2) for k in range(nb)]
    return P.difference(rond(vide.difference(unary_union(bras)),.035))
def roue2(x,y,z,spin,mt,nb,ph=0,e=.16):
    r=m*z/2; ext(A.translate(ailette2(z,r,.13,max(.24,r*.24),nb,.115,.25,ph),x,y),-e/2,e/2,p,spin,mt,(x,y),.03)
    tour([(0,.20),(.10,.20),(.13,.17),(.13,.08),(.23,.08),(.25,.05)],x,y,p,spin,'acier',32)
    tour([(0,.215),(.05,.21),(.062,.19)],x,y,p,spin,'rubis',24)
roue2(-.80,-.10,15,'roue1','or',5); 
r1,r2,r3=m*15/2,m*10/2,m*12/2
a=rad(38); x2=-.80+(r1+r2)*cos(a); y2=-.10+(r1+r2)*sin(a); roue2(x2,y2,10,'roue2','rose',4)
b=rad(-52); x3=x2+(r2+r3)*cos(b); y3=y2+(r2+r3)*sin(b); roue2(x3,y3,12,'roue3','or',5)
import json; json.dump({'roues':[[-.80,-.10,15],[x2,y2,10],[x3,y3,12]],'sable':json_sab},open('objets.json','w'))
# ---- 28 la clé
p=28
an=unary_union([ring(0,.98+.0,.20,.36,60),ring(-.34,.60,.17,.32,60),ring(.34,.60,.17,.32,60)]); ext(rond(an,.03),-.085,.085,p,'cle','orpoli',ch=.05,res=2)
o=tz(p,'cle','orpoli',[(0,.0),(.17,.0),(.21,-.04),(.21,-.10),(.13,-.15),(.13,-.22),(.17,-.26),(.17,-.31),(.105,-.36),(.10,-1.45),(.14,-1.48),(.14,-1.55),(.09,-1.60),(.06,-1.68),(0,-1.70)],n=40,ang=45); tr(o,T(0,.40,0)@R(-90,'X'))
pan=unary_union([rect(.30,-.86,.42,.60),]).difference(unary_union([rect(.42,-.98,.10,.12),rect(.42,-.74,.10,.12),rect(.24,-.86,.14,.09),rect(.50,-.86,.06,.10)])); ext(pan,-.055,.055,p,'cle','orpoli',ch=.025,res=1)
ext(disc(0,.62,.115,40),-.10,.10,p,'cle','rubis',ch=.05,res=2,ang=60)
# ---- 29 la boussole
p=29
tz(p,'fixe','orpoli',[(0,-.30),(1.0,-.30),(1.20,-.22),(1.26,-.08),(1.26,.06),(1.20,.12),(1.10,.13),(1.06,.08),(1.05,.0)],n=120,ang=40)
tz(p,'fixe','email',[(0,.0),(1.06,.0),(1.06,-.05)],n=96)
st=[]
for k in range(8):
    a=rad(45*k); L=.70 if k%2==0 else .42; w=.13 if k%2==0 else .09
    st.append(Polygon([(0,0),polar(w,a-pi/4),polar(L,a)])); 
ext(unary_union(st),-.005,.018,p,'fixe','noirpoli',ch=.004)
st=[Polygon([(0,0),polar(.13 if k%2==0 else .09,rad(45*k)+pi/4),polar(.70 if k%2==0 else .42,rad(45*k))]) for k in range(8)]
ext(unary_union(st),-.005,.016,p,'fixe','or',ch=.004)
for t,a in(('N',90),('E',0),('S',-90),('O',180)): x,y=polar(.86,rad(a)); ext(gras(texte('bod',t,.20,0,x,y),.006),-.005,.016,p,'fixe','noirpoli',ch=.002)
ext(unary_union([LineString([polar(.99,rad(6*k)),polar(1.03,rad(6*k))]).buffer(.006,cap_style=2) for k in range(60)]),-.005,.012,p,'fixe','noirpoli',ch=.002)
ext(Polygon([(-.075,0),(.075,0),(0,.80)]),.07,.10,p,'aiguille','cire',ch=.01); ext(Polygon([(-.075,0),(.075,0),(0,-.80)]),.07,.10,p,'aiguille','acier',ch=.01)
tz(p,'aiguille','orpoli',[(0,.15),(.05,.14),(.08,.11),(.08,.06)],n=24)
o=tz(p,'capot','orpoli',[(0,.16),(.9,.15),(1.14,.10),(1.24,.02),(1.24,-.02),(1.18,-.02),(1.10,.05),(.88,.10),(0,.11)],n=120,ang=40); o.data.transform(T(0,-1.26,0)); o.location=(0,1.26,.15)
o=ext(gras(texte('bod','TF',.62,.02),.012),.145,.185,p,'capot','or',ch=.006); o.data.transform(T(0,-1.26,0)); o.location=(0,1.26,.15)
tz(p,'verre','verre',[(1.06,.08),(1.0,.12),(.7,.165),(.35,.185),(0,.19)],n=72,ang=80)
# ---- 30 la sonnette (debout)
p=30
tz(p,'fixe','laque',[(0,-.72),(1.22,-.72),(1.28,-.67),(1.28,-.54),(1.20,-.46),(1.05,-.42),(0,-.42)],n=96)
tz(p,'fixe','orpoli',[(1.05,-.46),(1.07,-.40),(1.02,-.35),(.95,-.37),(.95,-.46)],n=96)
tz(p,'fixe','orpoli',[(.12,-.42),(.10,.40)],n=24)
cl=[(1.08,-.30),(1.10,-.26),(1.05,-.18),(.98,-.05),(.92,.12),(.82,.30),(.64,.46),(.40,.57),(.16,.61),(0,.62)]
tz(p,'cloche','orpoli',cl+[(max(0,r-.05),z-.045) for r,z in reversed(cl)],n=128,ang=50)
for z,r in((.02,.965),(-.20,1.066)): tz(p,'cloche','orpoli',[(r-.01,z-.03),(r+.025,z-.015),(r+.025,z+.015),(r-.01,z+.03)],n=128,ang=60)
tz(p,'bouton','orpoli',[(0,.96),(.10,.95),(.17,.90),(.17,.83),(.11,.77),(.06,.75),(.06,.55)],n=32,ang=50)
# ---- 31 le stylo plume (couché le long de y, plume vers le bas)
p=31
def st_(m_,prof,n=56,ang=40): o=tz(p,'stylo',m_,prof,n=n,ang=ang); return tr(o,R(-90,'X'))
st_('laque',[(.175,-.10),(.20,.0),(.215,.5),(.215,1.02)]); st_('laque',[(.215,1.12),(.215,1.5),(.20,1.9),(.165,2.10),(.10,2.20),(0,2.22)])
st_('orpoli',[(.21,1.0),(.235,1.02),(.235,1.12),(.21,1.14)]); st_('orpoli',[(.17,-.10),(.19,-.09),(.19,-.02),(.17,.0)]); st_('laque',[(.165,-.08),(.135,-.42),(.12,-.60),(.14,-.64),(.13,-.67),(0,-.67)]); st_('orpoli',[(.10,2.17),(.12,2.19),(.11,2.24),(.06,2.27),(0,2.275)])
nib=rond(Polygon([(-.115,-.55),(.115,-.55),(.15,-.80),(.10,-1.02),(.012,-1.26),(-.012,-1.26),(-.10,-1.02),(-.15,-.80)]),.01).difference(disc(0,-.84,.028,20)).difference(rect(0,-1.05,.010,.40))
o=ext(nib,.05,.075,p,'stylo','or',ch=.008)
for v in o.data.vertices: v.co.z-=v.co.x*v.co.x*3.4
o=ext(rect(.17,1.55,.075,1.0,.03),.15,.20,p,'stylo','orpoli',ch=.015); 
