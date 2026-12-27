exec(open('outils.py').read())
M=Matrix(((-1,0,0,0),(0,0,1,0),(0,1,0,0),(0,0,0,1)))
def rect(cx,cy,w,h,r=.0,n=6):
    b=box(cx-w/2+r,cy-h/2+r,cx+w/2-r,cy+h/2-r); return b.buffer(r,quad_segs=n) if r else b
def cadre(cx,cy,w,h,t,r=.0): return rect(cx,cy,w,h,r).difference(rect(cx,cy,w-2*t,h-2*t,max(0,r-t)))
def tr(o,m): o.data.transform(m); return o
def fa(p,y0,y1,part,m,ch=.04,res=0): return tr(ext(p,y0,y1,part,'fixe',m,ch=ch,res=res),M)
def fl(prof,x,z,part,m,n=48,mod=None,spin='fixe'):
    o=tour(prof,0,0,part,spin,m,n,mod=mod); return tr(o,Matrix.Translation((-x,0,z))@M)
def T(x=0,y=0,z=0): return Matrix.Translation((x,y,z))
def R(a,ax): return Matrix.Rotation(rad(a),4,ax)
# ================= 1 le grand tiroir (façade : y=0, vers l'extérieur +y)
fa(rect(0,2.1,4.5,3.3,.05),0,.28,1,'ebene',.05,1)
fa(cadre(0,2.1,4.5,3.3,.20,.05),.27,.40,1,'orpoli',.05,2)
fa(cadre(0,2.1,3.92,2.72,.035),.27,.31,1,'or',.012)
fa(cadre(0,2.62,3.46,1.40,.13,.08),.27,.47,1,'orpoli',.05,2)
for sx in(-1.86,1.86):
    fl([(0,.36),(.05,.36),(.075,.345),(.085,.31),(.085,.27)],sx,2.62,1,'or',16)
fl([(0,.37),(.44,.37),(.50,.355),(.52,.33),(.52,.27)],0,1.22,1,'or',64)
fl([(.20,.36),(.17,.42),(.15,.52),(.17,.62),(.24,.66)],0,1.22,1,'orpoli',40)
fl([(.22,.655),(.36,.66),(.40,.69),(.40,1.02),(.37,1.06)],0,1.22,1,'orpoli',72,mod=lambda i,j:1 if j in(0,1,4) else (1.0 if i%3 else .93))
fl([(.37,1.06),(.33,1.09),(.31,1.075),(0,1.10)],0,1.22,1,'orpoli',72)
W,D=4.16,5.5
ext(cadre(0,-D/2,W,D,.13),.62,3.18,1,'fixe','bois',ch=.03)
ext(rect(0,-D/2,W-.1,D-.1),.55,.70,1,'fixe','bois',ch=.02)
ext(cadre(0,-D/2,W,D,.13).buffer(-.03),3.17,3.215,1,'fixe','or',ch=.015)
ext(cadre(0,-D/2,W-.25,D-.25,.05),.68,2.95,1,'fixe','velours',ch=.02)
ext(rect(0,-D/2,W-.3,D-.3),.68,.76,1,'fixe','velours',ch=.03)
# ================= 2 l'ouverture dans la tour
fa(cadre(0,2.1,5.06,3.98,.17,.04),-.02,.17,2,'orpoli',.05,2)
fa(cadre(0,2.1,4.76,3.68,.12),-.05,.09,2,'ebene',.03)
fa(cadre(0,2.1,4.80,3.62,.14),-6.0,-.03,2,'noir',.01)
fa(rect(0,2.1,4.80,3.62),-6.1,-5.9,2,'noir',.01)
# ================= 3 un petit tiroir de layette
fa(rect(0,.70,2.26,1.26,.0),0,.13,3,'ebene',.045)
fa(cadre(0,.70,2.06,1.06,.045),.125,.155,3,'or',.012)
fa(cadre(0,.93,.98,.36,.05),.125,.175,3,'or',.02)
fa(rect(0,.93,.90,.28),.12,.14,3,'carte',.005)
fl([(0,.36),(.11,.35),(.14,.31),(.13,.27),(.06,.22),(.06,.12)],0,.42,3,'orpoli',12)
# ================= 4 le pilastre d'angle
def cannele(r,n=14,p=.12):
    c=[]
    for i in range(n):
        for f,q in((-.36,1),(-.26,1-p*.6),(0,1-p),(.26,1-p*.6),(.36,1)): c.append(polar(r*q,(i+f)*2*pi/n))
    return Polygon(c)
ext(cannele(.27),.22,4.0,4,'fixe','laque',ch=.02)
tour([(.27,.0),(.35,.02),(.37,.07),(.35,.12),(.30,.15),(.33,.19),(.33,.23),(.27,.27)],0,0,4,'fixe','orpoli',28)
tour([(.27,3.95),(.32,3.99),(.32,4.05),(.29,4.08),(.29,4.2)],0,0,4,'fixe','orpoli',28)
# ================= 5 le socle, 6 la corniche (dodécagone, faces dans l'axe des heures)
def P12(a): return Polygon([polar(a/cos(pi/12),rad(15+30*i)) for i in range(12)])
def bague(a0,a1,z0,z1,p,m,ch=.05,res=1): ext(P12(a1).difference(P12(a0)),z0,z1,p,'fixe',m,ch=ch,res=res)
bague(4,12.4,-3.0,-2.2,5,'laque',.10,2); bague(4,12.0,-2.2,-2.02,5,'orpoli',.06,2); bague(4,11.7,-2.02,-.62,5,'ebene',.06)
bague(4,11.9,-.62,-.44,5,'orpoli',.07,2); bague(4,11.35,-.44,-.18,5,'laque',.05); bague(4,11.0,-.18,.0,5,'or',.05)
Z=0
bague(9.6,10.75,Z,Z+.22,6,'orpoli',.07,2); bague(9.6,10.55,Z+.22,Z+1.7,6,'ebene',.04)
for k in range(12):
    a=rad(90-30*k); o=ext(rect(0,0,4.2,.94,.0),0,.05,6,'fixe','or',ch=.02)
    tr(o,Matrix.Rotation(a-pi/2,4,'Z')@T(0,10.55,Z+.96)@M)
    o=ext(rect(0,0,4.1,.84),0,.055,6,'fixe','ebene',ch=.01); tr(o,Matrix.Rotation(a-pi/2,4,'Z')@T(0,10.55,Z+.96)@M)
bague(9.6,11.0,Z+1.7,Z+1.92,6,'orpoli',.07,2); bague(9.6,11.5,Z+1.92,Z+2.5,6,'laque',.10,2); bague(9.6,11.8,Z+2.5,Z+2.72,6,'orpoli',.08,3)
ext(P12(11.6).difference(disc(0,0,9.95,144)),Z+2.70,Z+2.95,6,'fixe','laque',ch=.05,res=1)
tour([(10.15,Z+2.93),(10.12,Z+3.03),(10.02,Z+3.07),(9.92,Z+3.03),(9.89,Z+2.6),(9.89,Z+1.2)],0,0,6,'fixe','orpoli',144)
ext(disc(0,0,9.8,72),Z-8.2,Z-8,6,'fixe','noir',ch=.02)
