extends Node3D
## scripts/map_builder.gd — строит карту «Станция Заря»: ночной лес вокруг ж/д станции.
## Подключение: узел Node3D с этим скриптом в scenes/match.tscn (или оставьте, если уже стоит).
## Скрипт аккуратен к дублям: генераторы/крюки/поезда спавнит только если групп пусто.

const MAP_RADIUS: float = 70.0
const TREES_COUNT: int = 260

# Группы, которые match.gd может уже создать сам.
const GROUP_GEN := "generator"
const GROUP_HOOK := "hook"
const GROUP_TRAIN := "train"

var _rng := RandomNumberGenerator.new()


func _ready() -> void:
	_rng.seed = 4242  # фиксированный сид — карта одинакова у всех игроков
	# ждём два кадра, чтобы match.gd успел создать свои объекты, если он это делает
	await get_tree().process_frame
	await get_tree().process_frame
	_build_environment()
	_build_station()
	_build_rails()
	_build_forest()
	_build_boundary()
	_spawn_gameplay_props()


# ---------- окружение ----------

func _build_environment() -> void:
	var world_env := WorldEnvironment.new()
	world_env.name = "WorldEnvironment"
	var env := Environment.new()
	env.background_mode = Environment.BG_SKY
	var sky := Sky.new()
	var sky_mat := ProceduralSkyMaterial.new()
	sky_mat.sky_top_color = Color(0.03, 0.05, 0.10)
	sky_mat.sky_horizon_color = Color(0.10, 0.12, 0.16)
	sky_mat.ground_bottom_color = Color(0.02, 0.03, 0.04)
	sky_mat.ground_horizon_color = Color(0.08, 0.09, 0.11)
	sky.sky_material = sky_mat
	env.sky = sky
	env.ambient_light_source = Environment.AMBIENT_SOURCE_SKY
	env.ambient_light_energy = 0.25
	env.fog_enabled = true
	env.fog_light_color = Color(0.05, 0.07, 0.09)
	env.fog_density = 0.012
	env.fog_sky_affect = 0.6
	world_env.environment = env
	add_child(world_env)

	# лунный свет
	var moon := DirectionalLight3D.new()
	moon.name = "Moonlight"
	moon.rotation_degrees = Vector3(-48.0, 35.0, 0.0)
	moon.light_color = Color(0.65, 0.72, 0.9)
	moon.light_energy = 0.55
	moon.shadow_enabled = true
	add_child(moon)

	# земля: тёмная трава в радиусе карты + «пол» на всякий случай
	var ground := StaticBody3D.new()
	ground.name = "Ground"
	var gshape := CollisionShape3D.new()
	var cyl := CylinderShape3D.new()
	cyl.radius = MAP_RADIUS + 20.0
	cyl.height = 0.2
	gshape.shape = cyl
	ground.add_child(gshape)
	var gmesh := CylinderMesh.new()
	gmesh.top_radius = MAP_RADIUS + 20.0
	gmesh.bottom_radius = MAP_RADIUS + 20.0
	gmesh.height = 0.2
	var gmat := StandardMaterial3D.new()
	gmat.albedo_color = Color(0.10, 0.13, 0.08)
	gmat.roughness = 1.0
	gmesh.material = gmat
	gmesh.position.y = -0.1
	ground.add_child(gmesh)
	ground.position.y = -0.01
	add_child(ground)


# ---------- станция ----------

func _build_station() -> void:
	var st := Node3D.new()
	st.name = "Station"
	st.position = Vector3(0, 0, -18.0)
	add_child(st)

	# главный корпус
	var body := MeshInstance3D.new()
	var box := BoxMesh.new()
	box.size = Vector3(14.0, 5.0, 8.0)
	body.mesh = box
	var bmat := StandardMaterial3D.new()
	bmat.albedo_color = Color(0.35, 0.28, 0.22)
	bmat.roughness = 0.9
	box.material = bmat
	body.position = Vector3(0, 2.5, -4.0)
	st.add_child(body)

	var bc := CollisionShape3D.new()
	var bshape := BoxShape3D.new()
	bshape.size = box.size
	bc.shape = bshape
	bc.position = body.position
	var sb := StaticBody3D.new()
	sb.add_child(bc)
	sb.position = body.position
	st.add_child(sb)

	# двускатная крыша из двух повёрнутых плит
	for side: int in [-1, 1]:
		var roof := MeshInstance3D.new()
		var rbox := BoxMesh.new()
		rbox.size = Vector3(15.0, 0.3, 5.0)
		roof.mesh = rbox
		var rmat := StandardMaterial3D.new()
		rmat.albedo_color = Color(0.22, 0.10, 0.08)
		rbox.material = rmat
		roof.position = Vector3(0, 5.8, -4.0 + 1.6 * side)
		roof.rotation_degrees = Vector3(15.0 * side, 0, 0)
		st.add_child(roof)

	# окна: тёплые светящиеся плоскости на стене
	for i: int in range(6):
		var win := MeshInstance3D.new()
		var wbox := BoxMesh.new()
		wbox.size = Vector3(1.4, 1.8, 0.1)
		win.mesh = wbox
		var wmat := StandardMaterial3D.new()
		wmat.albedo_color = Color(1.0, 0.85, 0.45)
		wmat.emission_enabled = true
		wmat.emission = Color(1.0, 0.75, 0.35)
		wmat.emission_energy_multiplier = 1.6
		wbox.material = wmat
		win.position = Vector3(-5.0 + 2.0 * i, 2.6, 0.05)
		st.add_child(win)

	# платформа
	var plat := MeshInstance3D.new()
	var pbox := BoxMesh.new()
	pbox.size = Vector3(16.0, 0.4, 5.0)
	plat.mesh = pbox
	var pmat := StandardMaterial3D.new()
	pmat.albedo_color = Color(0.30, 0.28, 0.26)
	pbox.material = pmat
	plat.position = Vector3(0, 0.2, 3.0)
	st.add_child(plat)

	# навес на колоннах
	for i: int in range(4):
		var col := MeshInstance3D.new()
		var cbox := BoxMesh.new()
		cbox.size = Vector3(0.4, 4.0, 0.4)
		col.mesh = cbox
		var cmat := StandardMaterial3D.new()
		cmat.albedo_color = Color(0.28, 0.20, 0.14)
		cbox.material = cmat
		col.position = Vector3(-6.0 + 4.0 * i, 2.0, 3.0)
		st.add_child(col)
	var canopy := MeshInstance3D.new()
	var canbox := BoxMesh.new()
	canbox.size = Vector3(15.0, 0.25, 5.0)
	canopy.mesh = canbox
	var camat := StandardMaterial3D.new()
	camat.albedo_color = Color(0.20, 0.12, 0.09)
	canbox.material = camat
	canopy.position = Vector3(0, 4.2, 3.0)
	st.add_child(canopy)

	# колонна-часы
	var clock_col := MeshInstance3D.new()
	var ccbox := BoxMesh.new()
	ccbox.size = Vector3(0.6, 5.0, 0.6)
	clock_col.mesh = ccbox
	clock_col.position = Vector3(7.5, 2.5, 3.0)
	st.add_child(clock_col)
	var face := MeshInstance3D.new()
	var fbox := BoxMesh.new()
	fbox.size = Vector3(1.2, 1.2, 0.05)
	face.mesh = fbox
	var fmat := StandardMaterial3D.new()
	fmat.albedo_color = Color(0.9, 0.9, 0.85)
	fmat.emission_enabled = true
	fmat.emission = Color(0.9, 0.85, 0.6)
	fmat.emission_energy_multiplier = 0.8
	fbox.material = fmat
	face.position = Vector3(7.5, 4.6, 3.3)
	st.add_child(face)


# ---------- рельсы и поезда ----------

func _build_rails() -> void:
	var rails := Node3D.new()
	rails.name = "Rails"
	add_child(rails)
	# две нитки, идущие вдоль оси Z через всю карту
	for line: int in range(2):
		var z_off: float = 6.0 + 3.0 * line
		for side: float in [-1.0, 1.0]:
			var rail := MeshInstance3D.new()
			var rbox := BoxMesh.new()
			rbox.size = Vector3(0.12, 0.1, MAP_RADIUS * 2.0)
			rail.mesh = rbox
			var rmat := StandardMaterial3D.new()
			rmat.albedo_color = Color(0.45, 0.45, 0.48)
			rmat.metallic = 0.7
			rbox.material = rmat
			rail.position = Vector3(z_off + 0.75 * side, 0.05, 0)
			rails.add_child(rail)
		# шпалы
		var step := 1.2
		var count: int = int(MAP_RADIUS * 2.0 / step)
		for i: int in range(count):
			var tie := MeshInstance3D.new()
			var tbox := BoxMesh.new()
			tbox.size = Vector3(2.2, 0.1, 0.4)
			tie.mesh = tbox
			var tmat := StandardMaterial3D.new()
			tmat.albedo_color = Color(0.18, 0.14, 0.10)
			tbox.material = tmat
			tie.position = Vector3(z_off, 0.02, -MAP_RADIUS + step * i)
			rails.add_child(tie)

	# два поезда: у платформы и в лесу
	_spawn_train(Vector3(6.0, 0, -12.0), 0.0, "TrainPlatform")
	_spawn_train(Vector3(9.0, 0, 40.0), 0.0, "TrainForest")


func _spawn_train(pos: Vector3, yaw_deg: float, train_name: String) -> void:
	# если match.gd уже создал свои поезда — не дублируем
	if not get_tree().get_nodes_in_group(GROUP_TRAIN).is_empty():
		return
	var train := Node3D.new()
	train.name = train_name
	train.position = pos
	train.rotation_degrees = Vector3(0, yaw_deg, 0)
	add_child(train)
	for car: int in range(3):
		var body := MeshInstance3D.new()
		var bbox := BoxMesh.new()
		bbox.size = Vector3(3.0, 3.2, 8.0)
		body.mesh = bbox
		var bmat := StandardMaterial3D.new()
		bmat.albedo_color = Color(0.25, 0.26, 0.30)
		bmat.metallic = 0.4
		bbox.material = bmat
		body.position = Vector3(0, 1.8, 9.0 * car)
		train.add_child(body)
		# коллизия кузова
		var col := CollisionShape3D.new()
		var cs := BoxShape3D.new()
		cs.size = bbox.size
		col.shape = cs
		col.position = body.position
		var sb := StaticBody3D.new()
		sb.position = body.position
		sb.add_child(col)
		train.add_child(sb)


# ---------- лес ----------

func _build_forest() -> void:
	var forest := Node3D.new()
	forest.name = "Forest"
	add_child(forest)
	var placed: Array = []
	var attempts := 0
	while placed.size() < TREES_COUNT and attempts < TREES_COUNT * 8:
		attempts += 1
		var ang := _rng.randf() * TAU
		var dist := _rng.randf_range(14.0, MAP_RADIUS - 4.0)
		var pos := Vector3(cos(ang) * dist, 0, sin(ang) * dist)
		# не сажаем деревья в зоне станции и на рельсах
		if pos.distance_to(Vector3(0, 0, -18.0)) < 16.0:
			continue
		if absf(pos.x - 6.0) < 3.5 or absf(pos.x - 9.0) < 3.5:
			continue
		var ok := true
		for p: Vector3 in placed:
			if pos.distance_to(p) < 4.5:
				ok = false
				break
		if not ok:
			continue
		placed.append(pos)
		_spawn_tree(forest, pos)

	# камни
	for i: int in range(24):
		var ang := _rng.randf() * TAU
		var dist := _rng.randf_range(18.0, MAP_RADIUS - 6.0)
		var pos := Vector3(cos(ang) * dist, 0, sin(ang) * dist)
		if pos.distance_to(Vector3(0, 0, -18.0)) < 16.0:
			continue
		var rock := MeshInstance3D.new()
		var rsphere := SphereMesh.new()
		rsphere.radius = _rng.randf_range(0.6, 1.6)
		rsphere.height = rsphere.radius * 1.6
		rock.mesh = rsphere
		var rmat := StandardMaterial3D.new()
		rmat.albedo_color = Color(0.25, 0.25, 0.27)
		rmat.roughness = 1.0
		rsphere.material = rmat
		rock.position = pos + Vector3(0, rsphere.radius * 0.4, 0)
		forest.add_child(rock)
		var col := CollisionShape3D.new()
		var cs := SphereShape3D.new()
		cs.radius = rsphere.radius * 0.8
		col.shape = cs
		col.position = rock.position
		var sb := StaticBody3D.new()
		sb.position = rock.position
		sb.add_child(col)
		forest.add_child(sb)

	# фонари: вдоль платформы и редкие в лесу
	for i: int in range(5):
		_spawn_lamp(forest, Vector3(-8.0 + 4.0 * i, 0, -8.0))
	for i: int in range(6):
		var ang := TAU / 6.0 * i + 0.3
		_spawn_lamp(forest, Vector3(cos(ang) * 38.0, 0, sin(ang) * 38.0))


func _spawn_tree(parent: Node3D, pos: Vector3) -> void:
	var tree := Node3D.new()
	tree.position = pos
	parent.add_child(tree)
	var h := _rng.randf_range(5.0, 9.0)
	var r := _rng.randf_range(0.25, 0.45)

	var trunk := MeshInstance3D.new()
	var tcyl := CylinderMesh.new()
	tcyl.top_radius = r * 0.7
	tcyl.bottom_radius = r
	tcyl.height = h
	trunk.mesh = tcyl
	var tmat := StandardMaterial3D.new()
	tmat.albedo_color = Color(0.16, 0.12, 0.09)
	tmat.roughness = 1.0
	tcyl.material = tmat
	trunk.position = Vector3(0, h * 0.5, 0)
	tree.add_child(trunk)

	var crown := MeshInstance3D.new()
	var ccone := CylinderMesh.new()
	ccone.top_radius = 0.05
	ccone.bottom_radius = h * 0.32
	ccone.height = h * 0.9
	crown.mesh = ccone
	var cmat := StandardMaterial3D.new()
	cmat.albedo_color = Color(0.06, 0.14, 0.07)
	cmat.roughness = 1.0
	ccone.material = cmat
	crown.position = Vector3(0, h * 0.95, 0)
	tree.add_child(crown)

	# коллизия ствола
	var sb := StaticBody3D.new()
	var col := CollisionShape3D.new()
	var cs := CylinderShape3D.new()
	cs.radius = r * 1.2
	cs.height = h
	col.shape = cs
	col.position = Vector3(0, h * 0.5, 0)
	sb.add_child(col)
	tree.add_child(sb)


func _spawn_lamp(parent: Node3D, pos: Vector3) -> void:
	var lamp := Node3D.new()
	lamp.position = pos
	parent.add_child(lamp)
	var pole := MeshInstance3D.new()
	var pcyl := CylinderMesh.new()
	pcyl.top_radius = 0.06
	pcyl.bottom_radius = 0.08
	pcyl.height = 4.0
	pole.mesh = pcyl
	var pmat := StandardMaterial3D.new()
	pmat.albedo_color = Color(0.15, 0.15, 0.16)
	pcyl.material = pmat
	pole.position = Vector3(0, 2.0, 0)
	lamp.add_child(pole)
	var bulb := MeshInstance3D.new()
	var bs := SphereMesh.new()
	bs.radius = 0.18
	bs.height = 0.36
	bulb.mesh = bs
	var bmat := StandardMaterial3D.new()
	bmat.albedo_color = Color(1.0, 0.9, 0.6)
	bmat.emission_enabled = true
	bmat.emission = Color(1.0, 0.8, 0.45)
	bmat.emission_energy_multiplier = 2.0
	bs.material = bmat
	bulb.position = Vector3(0, 4.1, 0)
	lamp.add_child(bulb)
	var light := OmniLight3D.new()
	light.omni_range = 9.0
	light.light_color = Color(1.0, 0.8, 0.5)
	light.light_energy = 1.4
	light.position = Vector3(0, 4.0, 0)
	lamp.add_child(light)


# ---------- граница карты ----------

func _build_boundary() -> void:
	# невидимая стена по кругу
	var wall := StaticBody3D.new()
	wall.name = "Boundary"
	add_child(wall)
	var segs := 48
	for i: int in range(segs):
		var ang0 := TAU / segs * i
		var ang1 := TAU / segs * (i + 1)
		var mid := (ang0 + ang1) * 0.5
		var seg_len := 2.0 * MAP_RADIUS * sin((ang1 - ang0) * 0.5) + 0.4
		var col := CollisionShape3D.new()
		var cs := BoxShape3D.new()
		cs.size = Vector3(seg_len, 8.0, 0.5)
		col.shape = cs
		col.position = Vector3(cos(mid) * MAP_RADIUS, 4.0, sin(mid) * MAP_RADIUS)
		col.rotation.y = -mid
		wall.add_child(col)
	# декоративный частокол
	for i: int in range(segs):
		var mid := TAU / segs * i + TAU / segs * 0.5
		var post := MeshInstance3D.new()
		var pcyl := CylinderMesh.new()
		pcyl.top_radius = 0.22
		pcyl.bottom_radius = 0.28
		pcyl.height = 3.0
		post.mesh = pcyl
		var pmat := StandardMaterial3D.new()
		pmat.albedo_color = Color(0.14, 0.10, 0.07)
		pcyl.material = pmat
		post.position = Vector3(cos(mid) * (MAP_RADIUS - 1.0), 1.5, sin(mid) * (MAP_RADIUS - 1.0))
		add_child(post)


# ---------- игровые объекты ----------

func _spawn_gameplay_props() -> void:
	var gens := get_tree().get_nodes_in_group(GROUP_GEN)
	if gens.is_empty():
		var spots := [
			Vector3(-20.0, 0, -34.0), Vector3(22.0, 0, -28.0), Vector3(30.0, 0, 18.0),
			Vector3(-28.0, 0, 26.0), Vector3(0.0, 0, 44.0),
		]
		for pos: Vector3 in spots:
			_spawn_placeholder_generator(pos)
	var hooks := get_tree().get_nodes_in_group(GROUP_HOOK)
	if hooks.is_empty():
		var hspots := [
			Vector3(-10.0, 0, -2.0), Vector3(14.0, 0, 6.0), Vector3(-24.0, 0, 12.0),
			Vector3(26.0, 0, -10.0), Vector3(-34.0, 0, -14.0), Vector3(6.0, 0, 30.0),
		]
		for pos: Vector3 in hspots:
			_spawn_placeholder_hook(pos)


func _spawn_placeholder_generator(pos: Vector3) -> void:
	var gen := StaticBody3D.new()
	gen.name = "Generator"
	gen.position = pos
	gen.add_to_group(GROUP_GEN)
	add_child(gen)
	var body := MeshInstance3D.new()
	var bbox := BoxMesh.new()
	bbox.size = Vector3(1.6, 1.2, 1.2)
	body.mesh = bbox
	var bmat := StandardMaterial3D.new()
	bmat.albedo_color = Color(0.35, 0.35, 0.38)
	bmat.metallic = 0.5
	bbox.material = bmat
	body.position = Vector3(0, 0.6, 0)
	gen.add_child(body)
	var col := CollisionShape3D.new()
	var cs := BoxShape3D.new()
	cs.size = bbox.size
	col.shape = cs
	col.position = body.position
	gen.add_child(col)
	var lamp := OmniLight3D.new()
	lamp.omni_range = 4.0
	lamp.light_color = Color(0.9, 0.6, 0.2)
	lamp.light_energy = 0.8
	lamp.position = Vector3(0, 1.6, 0)
	lamp.name = "Lamp"
	gen.add_child(lamp)
	# маркер для match.gd, если он ищет точку взаимодействия по имени
	var inter := Marker3D.new()
	inter.name = "InteractPoint"
	inter.position = Vector3(0, 0.8, 0.8)
	gen.add_child(inter)


func _spawn_placeholder_hook(pos: Vector3) -> void:
	var hook := StaticBody3D.new()
	hook.name = "Hook"
	hook.position = pos
	hook.add_to_group(GROUP_HOOK)
	add_child(hook)
	var base := MeshInstance3D.new()
	var bcyl := CylinderMesh.new()
	bcyl.top_radius = 0.12
	bcyl.bottom_radius = 0.16
	bcyl.height = 3.0
	base.mesh = bcyl
	var bmat := StandardMaterial3D.new()
	bmat.albedo_color = Color(0.30, 0.30, 0.32)
	bcyl.material = bmat
	base.position = Vector3(0, 1.5, 0)
	hook.add_child(base)
	var arm := MeshInstance3D.new()
	var abox := BoxMesh.new()
	abox.size = Vector3(1.4, 0.1, 0.1)
	arm.mesh = abox
	abox.material = bmat
	arm.position = Vector3(0.5, 2.9, 0)
	hook.add_child(arm)
	var lamp := OmniLight3D.new()
	lamp.omni_range = 5.0
	lamp.light_color = Color(1.0, 0.15, 0.1)
	lamp.light_energy = 0.9
	lamp.position = Vector3(0.5, 2.8, 0)
	lamp.name = "Lamp"
	hook.add_child(lamp)
