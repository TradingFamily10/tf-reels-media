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
    T=lambda p:A.translate(p,x,y); ext(T(ailette(z,r,w,max(.95,r*.24),nb,la,courbe,ph)),z0,z0+ep,part,spin,matiere,piv,.07)
    tour([(0,z0+ep+.30),(.34,z0+ep+.30),(.42,z0+ep+.22),(.42,z0+ep+.05),(.8,z0+ep+.05),(.88,z0+ep-.03),(.88,z0+ep-.1)],x,y,part,spin,'acier',48)
    if zp:
        rp=m*zp/2; q=Polygon(dents(zp,rp).exterior.coords); ext(T(q),pig[0],pig[1],part,spin,'acier',piv,.05)
    tour([(0,-.6),(.16,-.6),(.16,z0+ep+1.0),(.10,z0+ep+1.15),(0,z0+ep+1.18)],x,y,part,spin,'acier',24)
def rubis(x,y,z,r,part,chaton=True,spin='fixe'):
    if chaton: tour([(r*1.02,z-.05),(r*1.06,z+.10),(r*1.22,z+.16),(r*1.55,z+.16),(r*1.68,z+.06),(r*1.70,z-.2)],x,y,part,spin,'orpoli',56)
    tour([(r*.20,z-.18),(r*.24,z+.0),(r*.42,z-.03),(r*.62,z+.09),(r*.86,z+.10),(r*1.0,z+.02),(r*1.03,z-.2)],x,y,part,spin,'rubis',56,60)
