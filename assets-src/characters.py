import bpy, math, os
from mathutils import Vector
out=os.path.abspath('dist/assets');os.makedirs('/tmp/ocb-render',exist_ok=True)
def build(female):
 bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
 def mat(n,c,metal=0):
  m=bpy.data.materials.new(n);m.diffuse_color=(*c,1);m.use_nodes=True;p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*c,1);p.inputs['Metallic'].default_value=metal;p.inputs['Roughness'].default_value=.38;return m
 skin=mat('skin',(.72,.43,.26));green=mat('emerald',(.008,.31,.12));lap=mat('lapels',(.008,.18,.075));white=mat('shirt',(.94,.94,.89));hair=mat('hair',(.028,.016,.012));dark=mat('eyes',(.015,.02,.018));gold=mat('gold',(.75,.47,.12),.65);mouth=mat('mouth',(.32,.09,.065));pants=mat('pants',(.025,.10,.065))
 def ell(n,l,s,m,p=None):
  bpy.ops.mesh.primitive_uv_sphere_add(segments=28,ring_count=16,location=l);o=bpy.context.object;o.name=n;o.scale=s;o.data.materials.append(m);bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
  for poly in o.data.polygons:poly.use_smooth=True
  if p:o.parent=p
  return o
 def limb(n,a,b,r,m,p=None):
  a,b=Vector(a),Vector(b);o=ell(n,(a+b)/2,(r,r,(b-a).length/2+r),m,p);o.rotation_mode='QUATERNION';o.rotation_quaternion=Vector((0,0,1)).rotation_difference(b-a);return o
 def panel(n,v,m):
  me=bpy.data.meshes.new(n);me.from_pydata(v,[],[tuple(range(len(v)))]);o=bpy.data.objects.new(n,me);bpy.context.collection.objects.link(o);o.data.materials.append(m);sol=o.modifiers.new('thickness','SOLIDIFY');sol.thickness=.025;be=o.modifiers.new('edge','BEVEL');be.width=.02;be.segments=3
 if female:ell('hair back',(0,.12,2.60),(.49,.38,.69),hair)
 ell('jacket',(0,0,1.38),(.49,.25,.60),green);ell('shirt',(0,-.22,1.58),(.20,.055,.35),white)
 for sign in [-1,1]:panel('lapel',[(sign*.27,-.27,1.91),(sign*.025,-.30,1.4),(sign*.36,-.27,1.68),(sign*.23,-.29,1.70),(sign*.36,-.27,1.82)],lap)
 if not female:panel('tie',[(0,-.29,1.79),(-.055,-.30,1.66),(-.04,-.30,1.40),(0,-.32,1.34),(.04,-.30,1.4),(.055,-.30,1.66)],gold)
 ell('neck',(0,0,2.00),(.16,.15,.23),skin);ell('head',(0,-.02,2.48),(.43,.34,.50),skin)
 for x in [-.42,.42]:ell('ear',(x,0,2.45),(.09,.09,.13),skin)
 ell('hair cap',(0,.02,2.78),(.44,.34,.26),hair)
 for i in range(6):ell('hair sweep',(-.27+i*.108,-.22,2.85-i*.012),(.14,.13,.12),hair)
 if female:
  for x in [-.37,.37]:ell('side hair',(x,.02,2.58),(.13,.23,.42),hair)
 for x in [-.16,.16]:
  ell('eye',(x,-.33,2.50),(.08,.025,.092),white);ell('iris',(x,-.354,2.50),(.038,.018,.05),dark);ell('highlight',(x-.012,-.369,2.52),(.009,.007,.012),white);limb('brow',(x-.06,-.325,2.63),(x+.06,-.33,2.64),.018,hair)
 ell('nose',(0,-.35,2.39),(.07,.09,.08),skin);ell('smile',(0,-.325,2.26),(.12,.027,.039),mouth);ell('teeth',(0,-.348,2.275),(.085,.01,.013),white)
 for z in [1.34,1.13]:ell('button',(.04,-.25,z),(.028,.019,.028),gold)
 ell('lapel pin',(-.27,-.29,1.76),(.034,.018,.034),gold);limb('left arm',(-.42,0,1.77),(-.57,-.02,1.12),.135,green);ell('left hand',(-.56,-.04,1.02),(.10,.08,.14),skin)
 bpy.ops.object.empty_add(location=(.41,0,1.77));arm=bpy.context.object
 limb('upper arm',(0,0,0),(.24,0,-.18),.135,green,arm);limb('forearm',(.24,0,-.18),(.39,0,.26),.113,green,arm);limb('cuff',(.39,0,.23),(.4,0,.33),.10,white,arm);ell('palm',(.42,-.01,.43),(.11,.065,.15),skin,arm)
 for x,z,l in [(.33,.53,.14),(.40,.57,.18),(.47,.57,.17),(.54,.53,.13)]:limb('finger',(x,-.01,z),(x,-.01,z+l),.026,skin,arm)
 limb('thumb',(.34,-.02,.39),(.25,-.02,.50),.038,skin,arm)
 scene=bpy.context.scene;scene.render.engine='CYCLES';scene.cycles.samples=24;scene.cycles.use_denoising=False;scene.render.resolution_x=360;scene.render.resolution_y=420;scene.render.resolution_percentage=100;scene.render.film_transparent=True;scene.render.image_settings.file_format='PNG';scene.render.image_settings.color_mode='RGBA';scene.world.color=(.38,.38,.38);scene.view_settings.view_transform='AgX'
 for loc,power,size in [((-3,-4,6),600,4),((3,-3,4),350,3),((1,3,5),550,3)]:
  bpy.ops.object.light_add(type='AREA',location=loc);o=bpy.context.object;o.data.energy=power;o.data.shape='DISK';o.data.size=size;o.rotation_euler=(Vector((0,0,1.8))-o.location).to_track_quat('-Z','Y').to_euler()
 bpy.ops.object.camera_add(location=(.05,-7,3));cam=bpy.context.object;cam.rotation_euler=(Vector((.10,0,2.0))-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=2.55;scene.camera=cam
 prefix='female' if female else 'male'
 for f in range(16):
  arm.rotation_euler=(0,math.sin(f/16*math.tau)*.20,math.sin(f/16*math.tau)*.06);scene.render.filepath=f'/tmp/ocb-render/{prefix}-{f:02d}.png';bpy.ops.render.render(write_still=True)
for female in [False,True]:build(female)
