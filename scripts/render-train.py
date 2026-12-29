# 3D source for the hero train (src/assets/train-*.webp), built and rendered in Blender 5.
# blender -b -P scripts/render-train.py -- <loco|coach|wheel|track|platform> <out.png> <px per metre> <samples> <bold .ttf>
# The site uses 100 px per metre, 128 samples and Noto Sans Bold; the wheel is resized to 112px.
import bpy, bmesh, math, random, sys
from mathutils import Vector
args=sys.argv[sys.argv.index('--')+1:]; what=args[0]; out=args[1]; PX=int(args[2]); SPP=int(args[3])
random.seed(7); FONT=args[4]
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; W=1.45; ELEV=math.radians(5)
# ---------- materials
def mat(name,col,metal=0,rough=.4,coat=0,emit=None,es=0,grime=0,bump=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; n=m.node_tree.nodes; l=m.node_tree.links
    b=next(x for x in n if x.type=='BSDF_PRINCIPLED')
    def s(k,v):
        if k in b.inputs: b.inputs[k].default_value=v
    s('Base Color',(*col,1)); s('Metallic',metal); s('Roughness',rough); s('Coat Weight',coat); s('Coat Roughness',.08)
    if emit: s('Emission Color',(*emit,1)); s('Emission Strength',es)
    if grime or bump:
        tc=n.new('ShaderNodeTexCoord'); mp=n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1.1,1.1,.35); l.new(tc.outputs['Object'],mp.inputs[0])
        no=n.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=5; no.inputs['Detail'].default_value=9; l.new(mp.outputs[0],no.inputs['Vector'])
    if grime:
        ge=n.new('ShaderNodeNewGeometry'); se=n.new('ShaderNodeSeparateXYZ'); l.new(ge.outputs['Position'],se.inputs[0])
        mr=n.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value=2.1; mr.inputs['From Max'].default_value=.7; l.new(se.outputs['Z'],mr.inputs[0])
        mu=n.new('ShaderNodeMath'); mu.operation='MULTIPLY'; l.new(mr.outputs[0],mu.inputs[0]); l.new(no.outputs[0],mu.inputs[1])
        m2=n.new('ShaderNodeMath'); m2.operation='MULTIPLY'; m2.inputs[1].default_value=grime; m2.use_clamp=True; l.new(mu.outputs[0],m2.inputs[0])
        mx=n.new('ShaderNodeMixRGB'); mx.inputs[1].default_value=(*col,1); mx.inputs[2].default_value=(.045,.034,.026,1); l.new(m2.outputs[0],mx.inputs[0]); l.new(mx.outputs[0],b.inputs['Base Color'])
        rr=n.new('ShaderNodeMapRange'); rr.inputs['To Min'].default_value=rough; rr.inputs['To Max'].default_value=.8; l.new(m2.outputs[0],rr.inputs[0]); l.new(rr.outputs[0],b.inputs['Roughness'])
    if bump:
        bu=n.new('ShaderNodeBump'); bu.inputs['Strength'].default_value=bump; bu.inputs['Distance'].default_value=.02; l.new(no.outputs[0],bu.inputs['Height']); l.new(bu.outputs[0],b.inputs['Normal'])
    return m
M=dict(
 silver=mat('silver',(.50,.51,.53),.55,.30,.6,grime=1.3), graph=mat('graph',(.075,.077,.083),.45,.32,.8,grime=1.1),
 band=mat('band',(.012,.012,.014),.2,.16,1), yellow=mat('yellow',(.90,.36,.0),0,.45,.2),
 roof=mat('roof',(.13,.13,.135),.4,.6,grime=.2,bump=.3), under=mat('under',(.050,.047,.044),.5,.62,bump=.6), steel=mat('steel',(.42,.41,.40),1,.34,bump=.2),
 cast=mat('cast',(.115,.108,.10),.7,.55,bump=.7), rubber=mat('rubber',(.012,.012,.012),0,.75), glass=mat('glass',(.02,.025,.03),.0,.04,1),
 cer=mat('cer',(.22,.06,.03),0,.2,1), copper=mat('copper',(.5,.24,.12),1,.35), white=mat('white',(.8,.8,.78),0,.4), red=mat('red',(.45,.02,.015),0,.35,.5),
 lamp=mat('lamp',(1,.9,.7),emit=(1,.82,.5),es=14), led=mat('led',(.1,.03,0),emit=(1,.42,.04),es=2.2), tail=mat('tail',(.3,0,0),emit=(1,.05,.02),es=1.5),
 stone=mat('stone',(.075,.071,.067),0,.9,bump=.8), conc=mat('conc',(.13,.125,.118),0,.85,bump=.6), rust=mat('rust',(.045,.024,.015),.5,.7,bump=.6))
# warm interior, a little different per window
m=bpy.data.materials.new('inside'); m.use_nodes=True; n=m.node_tree.nodes; l=m.node_tree.links; b=next(x for x in n if x.type=='BSDF_PRINCIPLED')
oi=n.new('ShaderNodeObjectInfo'); r=n.new('ShaderNodeMapRange'); r.inputs['To Min'].default_value=1.0; r.inputs['To Max'].default_value=2.2; l.new(oi.outputs['Random'],r.inputs[0])
ge=n.new('ShaderNodeNewGeometry'); se=n.new('ShaderNodeSeparateXYZ'); l.new(ge.outputs['Position'],se.inputs[0]); zr=n.new('ShaderNodeMapRange'); zr.inputs['From Min'].default_value=2.1; zr.inputs['From Max'].default_value=3.05; zr.inputs['To Min'].default_value=.45; zr.inputs['To Max'].default_value=1.6; l.new(se.outputs['Z'],zr.inputs[0])
mu=n.new('ShaderNodeMath'); mu.operation='MULTIPLY'; l.new(r.outputs[0],mu.inputs[0]); l.new(zr.outputs[0],mu.inputs[1]); l.new(mu.outputs[0],b.inputs['Emission Strength']); b.inputs['Emission Color'].default_value=(1,.50,.17,1); b.inputs['Base Color'].default_value=(.05,.03,.02,1); M['inside']=m
# clear reflective pane
m=bpy.data.materials.new('pane'); m.use_nodes=True; n=m.node_tree.nodes; l=m.node_tree.links; o=next(x for x in n if x.type=='OUTPUT_MATERIAL')
tr=n.new('ShaderNodeBsdfTransparent'); tr.inputs[0].default_value=(.72,.76,.78,1); gl=n.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value=.03; mx=n.new('ShaderNodeMixShader'); mx.inputs[0].default_value=.14; l.new(tr.outputs[0],mx.inputs[1]); l.new(gl.outputs[0],mx.inputs[2]); l.new(mx.outputs[0],o.inputs['Surface']); M['pane']=m
M['sil']=mat('sil',(.02,.016,.013),0,.95); M['cur']=mat('cur',(.16,.05,.03),0,.9,emit=(1,.35,.12),es=.25); M['paint']=mat('paint',(.02,.02,.023),0,.4,.3); M['tac']=mat('tac',(.55,.27,.01),0,.7,bump=.4)
for q in range(6): g=.085+q*.012; M['slab%d'%q]=mat('slab%d'%q,(g,g*.97,g*.92),0,.42,.25,bump=.35)
# ---------- geometry helpers
def add(name,bm,mt,bevel=0,smooth=False,seg=2):
    me=bpy.data.meshes.new(name); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); ob=bpy.data.objects.new(name,me); sc.collection.objects.link(ob); me.materials.append(M[mt])
    if smooth:
        for p in me.polygons: p.use_smooth=True
        try: me.set_sharp_from_angle(angle=math.radians(32))
        except Exception: pass
    if bevel:
        bv=ob.modifiers.new('b','BEVEL'); bv.width=bevel; bv.segments=seg; bv.limit_method='ANGLE'
    return ob
def box(x0,x1,y0,y1,z0,z1,mt,bevel=.012):
    bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1)
    for v in bm.verts: v.co=Vector(((x0+x1)/2+v.co.x*(x1-x0),(y0+y1)/2+v.co.y*(y1-y0),(z0+z1)/2+v.co.z*(z1-z0)))
    return add('box',bm,mt,bevel)
def cyl(p,q,r,mt,seg=20,r2=None):
    p,q=Vector(p),Vector(q); d=q-p; bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=True,segments=seg,radius1=r,radius2=r if r2 is None else r2,depth=d.length)
    rot=d.to_track_quat('Z','Y').to_matrix().to_4x4(); rot.translation=(p+q)/2; bmesh.ops.transform(bm,matrix=rot,verts=bm.verts); return add('cyl',bm,mt,smooth=True)
def poly(pts,y,t,mt,bevel=.01):  # XZ polygon standing proud of the side
    bm=bmesh.new(); a=[bm.verts.new((x,y,z)) for x,z in pts]; c=[bm.verts.new((x,y+t,z)) for x,z in pts]; k=len(pts); bm.faces.new(a); bm.faces.new(c)
    for i in range(k): bm.faces.new((a[i],a[(i+1)%k],c[(i+1)%k],c[i]))
    return add('poly',bm,mt,bevel)
def rrect(x0,x1,z0,z1,r=.08,k=6):
    P=[]
    for cx,cz,a in ((x1-r,z1-r,0),(x0+r,z1-r,90),(x0+r,z0+r,180),(x1-r,z0+r,270)):
        for i in range(k+1):
            t=math.radians(a+90*i/k); P.append((cx+r*math.cos(t),cz+r*math.sin(t)))
    return P
def tube(pts,r,mt):
    cu=bpy.data.curves.new('t','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=3; sp=cu.splines.new('POLY'); sp.points.add(len(pts)-1)
    for i,p in enumerate(pts): sp.points[i].co=(*p,1)
    ob=bpy.data.objects.new('t',cu); sc.collection.objects.link(ob); cu.materials.append(M[mt]); return ob
def coil(x,y,z0,z1,R=.085,r=.02,turns=5,mt='steel'):
    N=turns*14; tube([(x+R*math.cos(i/14*2*math.pi),y+R*math.sin(i/14*2*math.pi),z0+(z1-z0)*i/N) for i in range(N+1)],r,mt)
def loft(st,mt,zb=1.05,zs=3.2,zt=3.85):
    bm=bmesh.new(); rings=[]
    for x,h,k in st:
        half=[(W,zb),(W,zb+.45),(W,2.1),(W,2.7),(W,zs)]+[(W*math.cos(a)**.62 if math.cos(a)>1e-6 else 0,zs+(zt-zs)*math.sin(a)**.8) for a in [math.pi/2*i/12 for i in range(1,13)]]
        ring=[(-y,z) for y,z in half]+[(y,z) for y,z in reversed(half[:-1])]
        rings.append([bm.verts.new((x,y*k,zb+(z-zb)*h)) for y,z in ring])
    for a,b in zip(rings,rings[1:]):
        for i in range(len(a)): bm.faces.new((a[i],a[(i+1)%len(a)],b[(i+1)%len(b)],b[i]))
    bm.faces.new(rings[0]); bm.faces.new(rings[-1]); return add('body',bm,mt,.02,True)
Y=-W
def rail(x,z0,z1,y=Y-.07):  # grab rail
    tube([(x,Y,z0),(x,y,z0+.03),(x,y,z1-.03),(x,Y,z1)],.016,'steel')
def grille(x0,x1,z0,z1,n):
    poly(rrect(x0,x1,z0,z1,.03),Y-.004,.02,'rubber'); poly([(x0-.04,z0-.04),(x1+.04,z0-.04),(x1+.04,z0),(x0-.04,z0)],Y-.02,.03,'cast'); poly([(x0-.04,z1),(x1+.04,z1),(x1+.04,z1+.04),(x0-.04,z1+.04)],Y-.02,.03,'cast')
    for i in range(n):
        z=z0+(z1-z0)*(i+.5)/n; o=box(x0,x1,Y-.03,Y-.005,z-.012,z+.012,'cast',.003); 
def bogie(xc,offs,r,heavy):
    y=-1.12; zf=r+.17; L=max(offs)+.62
    # side frame, dropped between the axles
    p=[(xc-L,zf-.02),(xc-L,zf+.17),(xc-L+.12,zf+.24),(xc+L-.12,zf+.24),(xc+L,zf+.17),(xc+L,zf-.02)]
    for a in sorted(offs,reverse=True): p+=[(xc+a+.30,zf-.02),(xc+a+.24,zf+.09),(xc+a-.24,zf+.09),(xc+a-.30,zf-.02)]
    poly(p,y-.10,.18,'cast',.025); box(xc-L+.2,xc+L-.2,y-.115,y-.10,zf+.13,zf+.17,'under',.005)
    for a in offs:
        x=xc+a; box(x-.19,x+.19,y-.10,y+.05,r-.16,r+.17,'cast',.04); cyl((x,y-.17,r),(x,y,r),.145,'cast',28); cyl((x,y-.185,r),(x,y-.17,r),.10,'steel',24)
        for i in range(6):
            t=i*math.pi/3; cyl((x+.115*math.cos(t),y-.182,r+.115*math.sin(t)),(x+.115*math.cos(t),y-.165,r+.115*math.sin(t)),.013,'steel',6)
        for s in (-1,1): coil(x+s*.25,y-.02,r-.05,zf+.10,.068,.017,4); box(x+s*.25-.09,x+s*.25+.09,y-.10,y+.06,r-.10,r-.05,'cast',.01)
        tube([(x+.02,y-.12,r+.17),(x+.05,y-.15,zf+.3)],.012,'rubber')
        for s in (-1,1): box(x+s*(r+.045)-.035,x+s*(r+.045)+.035,-.90,-.76,r-.16,r+.14,'under',.01)  # brake shoes
    for s in (-1,1):
        coil(xc+s*.17,y-.03,zf+.24,1.02,.12,.03,3); tube([(xc+s*.45,y-.13,zf+.1),(xc+s*(.45+.5),y-.13,zf+.34)],.04,'cast'); tube([(xc+s*.62,y-.13,zf+.18),(xc+s*.95,y-.13,zf+.34)],.026,'steel')
    if heavy:
        for a,c in zip(sorted(offs),sorted(offs)[1:]): cyl((xc+(a+c)/2,y-.13,zf-.02),(xc+(a+c)/2,y+.05,zf-.02),.12,'under',20)
    tube([(xc-L+.1,y-.08,zf-.12),(xc+L-.1,y-.08,zf-.12)],.018,'under')
def buffer(x,s):
    for yy in (-.98,.98):
        cyl((x,yy,1.1),(x+s*.2,yy,1.1),.13,'cast',24); cyl((x+s*.2,yy,1.1),(x+s*.32,yy,1.1),.075,'steel'); cyl((x+s*.32,yy,1.1),(x+s*.35,yy,1.1),.23,'cast',32)
    box(min(x,x+s*.36),max(x,x+s*.36),-.16,.16,.93,1.16,'cast',.04)
    tube([(x+s*.02,-.6,1.0),(x+s*.14,-.62,.66),(x+s*.3,-.64,.6),(x+s*.36,-.64,.72)],.03,'rubber'); tube([(x+s*.02,-.42,1.0),(x+s*.18,-.44,.58),(x+s*.36,-.45,.66)],.026,'rubber')
def text(t,x,z,size,mt):
    cu=bpy.data.curves.new('x','FONT'); cu.body=t; cu.size=size; cu.extrude=.004; cu.font=bpy.data.fonts.load(FONT); ob=bpy.data.objects.new('x',cu); sc.collection.objects.link(ob); ob.rotation_euler=(math.pi/2,0,0); ob.location=(x,Y-.006,z); cu.materials.append(M[mt])
def insul(x,y,z,h=.26,r=.075,mt='cer'):
    cyl((x,y,z),(x,y,z+h),r*.5,mt)
    for i in range(5): cyl((x,y,z+h*(i+.3)/5),(x,y,z+h*(i+.72)/5),r,mt,20,r*.6)
def panto(x,up):
    for dx in (-.55,.55):
        for yy in (-.55,.55): insul(x+dx,yy,3.72)
    for yy in (-.55,.55): tube([(x-.7,yy,4.0),(x+.7,yy,4.0)],.03,'cast')
    for dx in (-.6,.6): tube([(x+dx,-.6,4.0),(x+dx,.6,4.0)],.03,'cast')
    if up: k=(x+1.02,4.52); h=(x-.25,5.17)
    else: k=(x+1.25,4.12); h=(x-.35,4.20)
    cyl((x-.45,0,4.03),(k[0],0,k[1]),.055,'cast'); tube([(x-.3,.12,4.0),(k[0]-.05,.1,k[1]-.09)],.018,'steel')
    for yy in (-.42,.42): tube([(k[0],yy*.3,k[1]),(h[0],yy,h[1]-.06)],.024,'steel')
    tube([(k[0]+.05,0,k[1]-.03),(h[0]+.05,.05,h[1]-.1)],.012,'steel'); cyl((k[0],-.2,k[1]),(k[0],.2,k[1]),.06,'cast')
    for dx in (-.17,.17): tube([(h[0]+dx,-1.0,h[1]-.13),(h[0]+dx,-.72,h[1]),(h[0]+dx,.72,h[1]),(h[0]+dx,1.0,h[1]-.13)],.024,'copper')
    tube([(h[0]-.17,-.42,h[1]-.02),(h[0],-.42,h[1]-.08),(h[0]+.17,-.42,h[1]-.02)],.016,'steel'); cyl((x-.5,-.2,4.06),(x+.15,-.2,4.1),.07,'under')
L=13.5 if what=='loco' else 11.5
LX=[1.95+0.0, 0]  # placeholder
LB=(3.25,L-3.25); LO=(-1.55,0,1.55); LR=.54
CB=(2.7,L-2.7); CO=(-1.22,1.22); CR=.46
def loco():
    f=[(0,.40,.84),(.06,.42,.90),(.20,.46,.965),(.55,.70,.985),(1.08,.965,1),(1.3,1,1),(3.2,1,1)]
    st=f+[(5+i*1.0,1,1) for i in range(6)]+[(L-x,h,k) for x,h,k in reversed(f)]
    loft(st,'silver')
    box(.18,L-.18,-W-.012,W+.012,1.02,1.17,'under',.02)                          # sole bar
    poly([(.17,1.20),(L-.17,1.20),(L-.17,1.36),(.13,1.36)],Y-.008,.02,'band',.002); poly([(.12,1.385),(L-.12,1.385),(L-.12,1.44),(.11,1.44)],Y-.008,.02,'yellow',.002)
    for flip in (0,1):
        X=(lambda x:L-x) if flip else (lambda x:x)
        q=[(X(a),b) for a,b in ((.62,2.42),(1.16,3.12),(1.24,3.14),(1.24,2.42))]; q2=[(X(a),b) for a,b in ((.52,2.37),(1.13,3.18),(1.29,3.19),(1.29,2.37))]
        poly(q2,Y-.006,.03,'rubber'); poly(q,Y-.014,.02,'glass',.004)
        a,c=sorted((X(1.42),X(2.12))); poly(rrect(a-.05,c+.05,2.37,3.19,.1),Y-.006,.03,'rubber'); poly(rrect(a,c,2.42,3.14,.07),Y-.014,.02,'glass',.004); box((a+c)/2-.012,(a+c)/2+.012,Y-.02,Y,2.42,3.14,'cast',.003)
        a,c=sorted((X(2.42),X(3.12))); poly(rrect(a-.03,c+.03,1.2,3.24,.06),Y-.003,.02,'rubber'); poly(rrect(a,c,1.23,3.21,.05),Y-.010,.02,'silver',.008); poly(rrect(a+.13,c-.13,2.5,3.05,.06),Y-.018,.02,'glass',.004); cyl((X(2.52),Y-.05,2.1),(X(2.52),Y,2.1),.03,'steel'); box(min(X(2.48),X(2.62)),max(X(2.48),X(2.62)),Y-.055,Y-.035,2.09,2.12,'steel',.004)
        rail(X(2.34),1.45,2.75); rail(X(3.2),1.45,2.75)
        for z in (.55,.80): box(min(X(2.44),X(3.1)),max(X(2.44),X(3.1)),Y-.05,Y+.2,z,z+.03,'cast',.006)
        for x in (2.46,3.08): box(X(x)-.015,X(x)+.015,Y-.04,Y,.55,1.1,'cast',.004)
        # mirror, wiper, headlamp pods, cattle guard
        tube([(X(1.33),Y,3.0),(X(1.33),Y-.16,3.0)],.012,'cast'); poly(rrect(X(1.33)-.05,X(1.33)+.05,2.78,3.08,.03),Y-.18,.03,'rubber')
        for yy in (-1.0,1.0): cyl((X(-.03),yy,1.72),(X(.12),yy,1.72),.13,'cast',28); cyl((X(-.045),yy,1.72),(X(-.028),yy,1.72),.105,'lamp' if not flip else 'glass',28)
        cyl((X(-.02),-1.18,1.98),(X(.1),-1.18,1.98),.06,'tail' if flip else 'red',20)
        bm=bmesh.new(); vs=[(X(-.30),-.0,.22),(X(.12),-1.25,.22),(X(.12),1.25,.22),(X(-.02),0,.86),(X(.12),-1.25,.92),(X(.12),1.25,.92)]; v=[bm.verts.new(p) for p in vs]
        for ff in ((0,1,4,3),(0,3,5,2),(1,2,5,4),(0,2,1),(3,4,5)): bm.faces.new([v[i] for i in ff])
        add('guard',bm,'under',.02); buffer(X(.1),-1 if not flip else 1)
        cyl((X(1.55),-.5,3.8),(X(1.15),-.5,3.86),.05,'steel',20,.09); cyl((X(1.55),-.3,3.8),(X(1.2),-.3,3.86),.04,'steel',20,.07)
        box(min(X(1.1),X(1.5)),max(X(1.1),X(1.5)),-.3,.3,3.70,3.90,'silver',.05); cyl((X(1.07),0,3.8),(X(1.1),0,3.8),.08,'lamp',24)
    x=3.55
    for i,w in enumerate((1.25,)*5): grille(x,x+w-.18,2.62,3.12,11); x+=1.32
    for x in (3.42,6.10,8.75): box(x-.006,x+.006,Y-.004,Y+.02,1.2,3.3,'rubber',.001)
    for x in [3.6+i*.42 for i in range(16)]: 
        for z in (1.52,2.5): cyl((x,Y-.008,z),(x,Y,z),.010,'steel',8)
    # roof line
    panto(3.7,True); panto(L-3.3,False)
    box(5.5,8.1,-.9,.9,3.6,3.98,'roof',.06); 
    for i in range(10): box(5.64+i*.235,5.75+i*.235,-.92,-.5,3.72,3.93,'rubber',.01)
    for i in range(3): cyl((5.98+i*.82,-.35,3.98),(5.98+i*.82,-.35,4.03),.3,'cast',32); 
    for x in (5.1,8.45,8.95): insul(x,-.3,3.8,.36,.09)
    tube([(4.4,-.3,4.02),(5.1,-.3,4.2),(8.45,-.3,4.2),(8.95,-.3,4.2),(9.6,-.3,4.02)],.022,'copper'); box(8.3,9.1,.1,.6,3.75,4.05,'cast',.03)
    text('Tejas Express',3.62,1.72,.72,'paint'); text('TM 01',.86,1.72,.30,'paint'); text('DEVOPS LINE  KOLHAPUR',7.62+.9,1.56,.15,'paint') if False else None
    for i in range(4): poly([(8.55+i*.40,1.46),(8.55+i*.40+.24-.04*i,1.46),(9.10+i*.40+.24-.04*i,2.5),(9.10+i*.40,2.5)],Y-.007,.02,('band','band','band','yellow')[i],0)
    # underframe
    cx=L/2; box(cx-1.25,cx+1.25,-1.25,1.2,.34,1.0,'under',.05)
    for i in range(15): box(cx-1.16+i*.16,cx-1.13+i*.16,-1.33,-1.25,.42,.94,'under',.006)
    for b in LB: bogie(b,LO,LR,True)
    tube([(3.6,-1.33,.98),(L-3.6,-1.33,.98)],.02,'copper'); tube([(3.6,-1.33,.92),(L-3.6,-1.33,.92)],.014,'rubber')
def coach():
    loft([(.02,1,.97),(.10,1,1)]+[(1+i,1,1) for i in range(int(L)-1)]+[(L-.10,1,1),(L-.02,1,.97)],'graph',zs=3.25,zt=3.82)
    box(.08,L-.08,-W-.008,W+.008,1.0,1.12,'under',.02)
    poly([(.1,2.02),(L-.1,2.02),(L-.1,3.16),(.1,3.16)],Y-.006,.02,'band',.002)
    poly([(.1,1.955),(L-.1,1.955),(L-.1,2.0),(.1,2.0)],Y-.008,.02,'yellow',.002); poly([(.1,3.18),(L-.1,3.18),(L-.1,3.2),(.1,3.2)],Y-.008,.02,'silver',.002)
    n=6; x0=2.05; pitch=(L-2*x0)/n
    for i in range(n):
        a=x0+i*pitch+.09; c=x0+(i+1)*pitch-.09; poly(rrect(a-.045,c+.045,2.125,3.055,.13),Y-.014,.015,'rubber',.006); poly(rrect(a,c,2.17,3.01,.1),Y-.020,.008,'inside',0)
        # seats, luggage rack, curtain, a few passengers
        for s in range(2):
            sx=a+.13+s*.50+random.uniform(-.03,.03); poly(rrect(sx,sx+.27,2.12,2.62,.07),Y-.024,.003,'sil',0); poly(rrect(sx+.03,sx+.24,2.55,2.70,.05),Y-.025,.002,'sil',0)
            if random.random()<.42: cyl((sx+.33,Y-.026,2.60),(sx+.33,Y-.023,2.60),.08,'sil',24); poly(rrect(sx+.22,sx+.44,2.18,2.51,.08),Y-.026,.003,'sil',0)
        poly([(a,2.88),(c,2.88),(c,2.90),(a,2.90)],Y-.025,.003,'sil',0)
        w=random.choice((.09,.09,.2,.34)); 
        for k in range(int(w/.045)): poly([(a+.01+k*.045,2.18),(a+.045+k*.045,2.18),(a+.045+k*.045,3.0),(a+.01+k*.045,3.0)],Y-.027,.003,'cur',.002)
        poly(rrect(a,c,2.17,3.01,.1),Y-.036,.004,'pane',0)
    for flip in (0,1):
        X=(lambda x:L-x) if flip else (lambda x:x)
        a,c=sorted((X(.42),X(1.22))); poly(rrect(a-.04,c+.04,1.12,3.22,.07),Y-.010,.02,'rubber'); poly(rrect(a,c,1.15,3.18,.06),Y-.018,.02,'graph',.008)
        poly(rrect(a+.2,c-.2,2.2,2.98,.08),Y-.026,.02,'rubber'); poly(rrect(a+.23,c-.23,2.23,2.95,.06),Y-.030,.01,'inside',0); poly(rrect(a+.23,c-.23,2.23,2.95,.06),Y-.036,.003,'pane',0)
        for x in (.35,1.29): rail(X(x),1.35,2.6)
        box(min(X(1.08),X(1.16)),max(X(1.08),X(1.16)),Y-.05,Y-.02,2.05,2.12,'steel',.01)
        for z in (.45,.70): box(a+.03,c-.03,Y-.04,Y+.2,z,z+.03,'cast',.006)
        for x in (a+.05,c-.05): box(x-.014,x+.014,Y-.03,Y,.45,1.05,'cast',.004)
        a,c=sorted((X(1.45),X(1.93))); poly(rrect(a,c,2.62,2.98,.03),Y-.016,.02,'rubber'); 
        for r in range(4):
            for k in range(13):
                if random.random()<.55: box(a+.04+k*.032,a+.06+k*.032,Y-.022,Y-.015,2.69+r*.06,2.715+r*.06,'led',0)
        bx=sorted((X(-.34),X(.03))); 
        for k in range(6): q=sorted((X(.02-k*.06),X(-.02-k*.06))); box(q[0],q[1],-.72,.72,1.15,3.35,'rubber',.015)
        buffer(X(.05),-1 if not flip else 1)
    for x in (4.02,7.48): box(x-.004,x+.004,Y-.003,Y+.02,1.12,1.95,'rubber',.001)
    # roof: AC units, ribs, vents
    for c in (2.7,L-2.7):
        box(c-1.25,c+1.25,-.95,.95,3.66,3.99,'roof',.07)
        for i in range(16): box(c-1.12+i*.142,c-1.06+i*.142,-.97,-.6,3.76,3.92,'rubber',.006)
        for s in (-.5,.5): cyl((c+s,-.25,3.98),(c+s,-.25,4.02),.3,'cast',32)
    for i in range(6): box(4.4+i*.53,4.43+i*.53,-1.05,1.05,3.70,3.835,'graph',.01)
    # underframe gear
    for a,c,z in ((4.75,5.75,.42),(5.85,6.45,.55)):
        box(a,c,-1.28,.2,z,.98,'under',.03); 
        for k in range(int((c-a)/.3)): box(a+.06+k*.3,a+.28+k*.3,-1.295,-1.27,z+.07,.92,'cast',.01)
    cyl((6.55,-1.1,.72),(7.0,-1.1,.72),.2,'under',28); tube([(4.4,-1.3,.95),(L-4.4,-1.3,.95)],.018,'cast')
    for b in CB: bogie(b,CO,CR,False)
def wheel(r=.5):
    def d(y0,y1,rad,mt,s=96): cyl((0,y0,r),(0,y1,r),rad,mt,s)
    d(-.90,-.77,r,'steel'); d(-.905,-.90,r*.86,'cast'); d(-.92,-.90,r*.62,'under'); d(-.93,-.92,r*.55,'cast'); d(-.96,-.93,r*.34,'steel')
    for i in range(10):
        t=i*math.tau/10; cyl((r*.74*math.cos(t),-.915,r+r*.74*math.sin(t)),(r*.74*math.cos(t),-.90,r+r*.74*math.sin(t)),r*.065,'rubber',16)
        cyl((r*.49*math.cos(t+.3),-.945,r+r*.49*math.sin(t+.3)),(r*.49*math.cos(t+.3),-.925,r+r*.49*math.sin(t+.3)),r*.035,'under',8)
def track(T=6.0):
    for yy in (-.838,.838):
        box(-T,2*T,yy-.036,yy+.036,-.045,0,'steel',.01); box(-T,2*T,yy-.012,yy+.012,-.14,-.03,'rust',.004); box(-T,2*T,yy-.07,yy+.07,-.165,-.14,'rust',.004)
    for i in range(-10,21):
        x=i*.6+.3; box(x-.12,x+.12,-1.35,1.35,-.34,-.165,'conc',.03)
        for yy in (-.838,.838):
            for s in (-1,1): box(x-.05,x+.05,yy+s*.09-.03,yy+s*.09+.03,-.17,-.12,'under',.012)
    protos=[]
    for k in range(9):
        bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=2,radius=1)
        for v in bm.verts: v.co*=random.uniform(.72,1.1)
        me=bpy.data.meshes.new('s'); bm.to_mesh(me); bm.free(); me.materials.append(M['stone']); protos.append(me)
    box(-T,2*T,-2.6,2,-.6,-.36,'stone',0)
    for i in range(5200):
        x=random.uniform(0,T); y=random.uniform(-2.5,1.6); z=-.30-max(0,-y-1.5)*.3+random.uniform(-.03,.07); s=random.uniform(.028,.06); me=random.choice(protos); rot=[random.uniform(0,6) for _ in range(3)]; sq=random.uniform(.6,1)
        for dx in (-T,0,T):
            if -1<x+dx<T+1: o=bpy.data.objects.new('s',me); o.location=(x+dx,y,z); o.scale=(s,s*sq,s*.8); o.rotation_euler=rot; sc.collection.objects.link(o)
def platform(T=6.0):
    for i in range(-3,13):
        for j in range(5):
            x=i*.6; y=-j*.6; q=(i%10)*7+j*13; box(x+.006,x+.594,y-.594,y-.006,-.1,.004*((q*5)%3-1)*.5,'slab%d'%(q%6),.008)
        box(i*.6+.005,i*.6+.595,.0,.34,-.3,.02,'slab%d'%(5-(i%3)),.02)
        box(i*.6+.008,i*.6+.592,-.52,-.08,-.05,.012,'tac',.006)
        for k in range(4):
            xx=i*.6+.10+k*.133; box(xx-.024,xx+.024,-.49,-.11,.01,.026,'tac',.008)
    box(-T,2*T,.0,.3,-1.2,-.02,'conc',.01); box(-T,2*T,-4,0,-.4,-.12,'under',0)
{'platform':platform,'loco':loco,'coach':coach,'wheel':wheel,'track':track}[what]()
# ---------- light: a dark station, long lamps overhead, a cool sky edge
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; bg=next(x for x in w.node_tree.nodes if x.type=='BACKGROUND'); bg.inputs[0].default_value=(.10,.11,.13,1); bg.inputs[1].default_value=.55
def area(loc,rot,sx,sy,e,c):
    li=bpy.data.lights.new('a','AREA'); li.shape='RECTANGLE'; li.size=sx; li.size_y=sy; li.energy=e; li.color=c; o=bpy.data.objects.new('a',li); o.location=loc; o.rotation_euler=[math.radians(a) for a in rot]; sc.collection.objects.link(o)
cx=3 if what in('track','platform') else 0 if what=='wheel' else L/2
area((cx,-7.5,6.8),(50,0,0),26,.7,1250,(1,.93,.82)); area((cx,-9,5.4),(68,0,0),28,.5,330,(.80,.88,1)); area((cx,3.6,8),(-24,0,0),26,1.4,1500,(.78,.87,1)); area((cx,-5,.1),(118,0,0),26,.5,130,(1,.86,.68))
# ---------- camera
c=bpy.data.cameras.new('c'); c.type='ORTHO'; co=bpy.data.objects.new('c',c); sc.collection.objects.link(co); sc.camera=co
def frame(x0,x1,v0,v1):  # v = height on screen in metres
    xc=(x0+x1)/2; vc=(v0+v1)/2; co.rotation_euler=(math.pi/2-ELEV,0,0); up=Vector((0,math.sin(ELEV),math.cos(ELEV))); back=Vector((0,-math.cos(ELEV),math.sin(ELEV))); co.location=Vector((xc,0,0))+up*vc+back*30
    c.ortho_scale=max(x1-x0,v1-v0); sc.render.resolution_x=round((x1-x0)*PX); sc.render.resolution_y=round((v1-v0)*PX)
if what in('loco','coach'): frame(-.35,L+.35,-.3,5.3 if what=='loco' else 4.2)
elif what=='wheel': s=math.sin(ELEV)*-.9; frame(-.5,.5,.5*math.cos(ELEV)+s-.5,.5*math.cos(ELEV)+s+.5)
elif what=='platform': ELEV=math.radians(30); frame(0,6,-1.25,.35)
else: frame(0,6,-.6,.05)
sc.render.engine='CYCLES'; sc.cycles.samples=SPP; sc.cycles.use_denoising=True; sc.render.film_transparent=True; sc.view_settings.view_transform='AgX'
try: sc.view_settings.look='AgX - Medium High Contrast'
except Exception as e: print(e)
sc.view_settings.exposure=.25
p=bpy.context.preferences.addons['cycles'].preferences
for t in ('OPTIX','CUDA'):
    try:
        p.compute_device_type=t; p.get_devices()
        for d in p.devices: d.use=d.type==t
        if any(d.use for d in p.devices): sc.cycles.device='GPU'; print('GPU',t); break
    except Exception as e: print(t,e)
sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_mode='RGBA'; sc.render.filepath=out; bpy.ops.render.render(write_still=True)
