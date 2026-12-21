# Running Guide illustrations

[Running Guide](../../exercises/running.html) uses these WebP files in the sidebar and detail view. The [running data](../../js/running-data.js) sets the image on each exercise so other categories keep their existing art. The 53 entries share 50 poses. Step-Up appears three times and Single-Leg Romanian Deadlift appears twice.

The banner and Relaxed Strides use a 960-pixel-high export of the [original runner](../images/shortcut-running.png). The built-in imagegen tool used a 480-pixel-wide copy of that original as its character reference for the other 49 illustrations. Exports use the individual poses at their original size or smaller.

## Prompt templates

For each render, join the indicated template and the pose description with a space. The single walking pose has its complete prompt. Headings list only the files selected from each render in reading order.

### row

> Illustrate a professional exercise instruction sprite sheet for IGNITE. LANDSCAPE 2:1 wide image with THREE full-body characters IN A SINGLE HORIZONTAL ROW. Divide the canvas into three equal-width invisible vertical strips. Each figure fills most of the height. Center each figure exactly within its own strip, left to right. Background must be perfectly flat pure #ffffff white, also between figures and under feet. No shadows on the ground, no gradients, scenery, arrows, text, symbols, borders, lines or frame. Each separate illustration MUST fit completely inside its cell with white margins on all sides, including props, shoes, hair and hands. Use the SAME young male athlete in the reference in every cell. Match his exact face, happy large brown eyes, tousled swept brown hair, smile, athletic build, plain royal blue tee, black shorts, white ankle socks and black trainers with white soles. Crisp detailed 3D animated feature film character, sharp edges, excellent anatomy, bright studio light, no haze, no blur. Each cell has one athlete and one pose. Follow the biomechanics closely.

### grid

> Illustrate a professional exercise instruction sprite sheet for IGNITE. SQUARE image. FOUR full-body characters in a precise 2x2 grid of equal squares with clear white gutters. Fill each quadrant. Read top left, top right, bottom left, bottom right. Background must be perfectly flat pure #ffffff white, also between figures and under feet. No shadows on the ground, no gradients, scenery, arrows, text, symbols, borders, lines or frame. Each separate illustration MUST fit completely inside its cell with white margins on all sides, including props, shoes, hair and hands. Use the SAME young male athlete in the reference in every cell. Match his exact face, happy large brown eyes, tousled swept brown hair, smile, athletic build, plain royal blue tee, black shorts, white ankle socks and black trainers with white soles. Crisp detailed 3D animated feature film character, sharp edges, excellent anatomy, bright studio light, no haze, no blur. Each cell has one athlete and one pose. Follow the biomechanics closely.

### pair

> Illustrate a professional exercise instruction sprite sheet for IGNITE. LANDSCAPE image, TWO full-body characters side by side, occupying the left and right HALF respectively. Each fills most of the height and width of its half. Left to right. Background must be perfectly flat pure #ffffff white, also between figures and under feet. No shadows on the ground, no gradients, scenery, arrows, text, symbols, borders, lines or frame. Each separate illustration MUST fit completely inside its cell with white margins on all sides, including props, shoes, hair and hands. Use the SAME young male athlete in the reference in every cell. Match his exact face, happy large brown eyes, tousled swept brown hair, smile, athletic build, plain royal blue tee, black shorts, white ankle socks and black trainers with white soles. Crisp detailed 3D animated feature film character, sharp edges, excellent anatomy, bright studio light, no haze, no blur. Each cell has one athlete and one pose. Follow the biomechanics closely.

### stack

> Illustrate a professional exercise instruction sprite sheet for IGNITE. PORTRAIT 4:5 image. TWO horizontal full-body exercise demonstrations STACKED vertically, centered in top half and bottom half with clear white space at the center horizontal cut. Each fills most of the width. Top to bottom. Background must be perfectly flat pure #ffffff white, also between figures and under feet. No shadows on the ground, no gradients, scenery, arrows, text, symbols, borders, lines or frame. Each separate illustration MUST fit completely inside its cell with white margins on all sides, including props, shoes, hair and hands. Use the SAME young male athlete in the reference in every cell. Match his exact face, happy large brown eyes, tousled swept brown hair, smile, athletic build, plain royal blue tee, black shorts, white ankle socks and black trainers with white soles. Crisp detailed 3D animated feature film character, sharp edges, excellent anatomy, bright studio light, no haze, no blur. Each cell has one athlete and one pose. Follow the biomechanics closely.

## Render prompts

### walk.webp (single)

> Create ONE high-resolution full-body transparent 3D character render, portrait framing for an IGNITE fitness exercise card. Match the supplied reference exactly for the same young male athlete's face, large expressive brown eyes, tousled swept brown hair, smile, athletic proportions, royal blue plain crew-neck short-sleeve athletic tee, black shorts, white ankle socks and black trainers with white soles. Change the pose to a brisk WALK towards the right in three-quarter side view. His leading foot lands on its heel with toes up, trailing toes still planted, no flight phase. Relaxed shoulders, natural opposite arm swing with loose hands low beside his hips, upright torso, looking straight ahead. Show the complete body, both shoes, fingers and hair fully inside frame with a narrow clear margin. Fill the available space with this one character. Very sharp precise contours, crisp detail in eyes, fabric seams, fingers and shoelaces. Polished animated-film 3D studio lighting. True transparent alpha around the figure and between limbs. No ground, no cast shadow, no reflection, no glow, no fog, no motion blur, no text, no arrows or decoration.

### arm-circles.webp, high-knees.webp, standing-quad-stretch.webp (row)

> LEFT: ARM CIRCLES, front view both arms fully extended horizontally to either side at shoulder height to form a T. Fingers extended. Feet hip width apart. CENTER: HIGH KNEES, three-quarter front view. Run tall on the ball of the left foot while driving right thigh to waist height, lower leg vertical, toes up. Opposite left hand at chest height, right elbow back both bent at 90 degrees. RIGHT: Standing quadriceps stretch in three-quarter side view. Stand tall, ONE hand on thin upright support. Bend the other leg back at the knee and hold the lifted ankle behind his buttocks with his free same-side hand. Both knees close together and pointing down, both thighs vertical.

### ankle-mobility-rocks.webp, leg-swings.webp, walking-lunge-with-twist.webp (row)

> LEFT: Ankle mobility rock. Profile looking right, standing in short staggered stance pressing bent front knee toward toes, both heels planted, hands on hips. CENTER: Standing forward leg swing, side view. One hand on a thin upright metal support, one foot planted and the other leg swings straight forward to about 40 degrees. RIGHT: Walking lunge with a twist. Front three-quarter view, front knee bent 90 degrees and rear knee almost touching floor behind him. Hands clasped in front of chest and torso turned toward the front knee.

### a-march.webp, b-march.webp (grid)

> All face RIGHT in strict side profile, upright, opposite arm drives forward to raised knee. TOP LEFT: A-march, supporting foot FLAT on ground, upright standing, opposite knee raised to waist height at right angle, shin vertical and toes up. TOP RIGHT: A-skip. Light explosive hop, supporting leg straight down and ankle extended with toes pointed DOWN midair, opposite knee high and sharply bent so heel tucked close to seat. Vigorous bent arm drive. BOTTOM LEFT: B-march. Plant standing foot FLAT on ground and raise other leg forward with thigh at waist height and shin unfolding diagonally down and forward, toes lifted. BOTTOM RIGHT: B-skip. Light spring off the toes, airborne trailing leg extending down and slightly back, lead leg unfolding forward with knee still softly bent and foot sweeping down, toes up. Strong bent arm drive.

### ankling.webp, calf-step-overs.webp, knee-step-overs.webp (row)

> Three stages of a track step-over drill. All face RIGHT in profile, standing tall LEFT leg straight down with left foot planted under hip, elbows bent in running position and left arm forward. Show the RIGHT shoe directly beside the standing leg progressively higher from left to right. LEFT: Ankling. Very small running step, right toes just raised a couple inches off the floor, right shoe passing immediately beside the standing ANKLE. CENTER: Calf step-over. Bend the right knee to lift right shoe up to the middle of left CALF, foot directly under hips. RIGHT: Knee step-over. Tuck right heel directly under hips at height of left KNEE, right thigh high, right knee pointing forward.

### butt-kicks.webp, side-skips.webp, carioca.webp (row)

> LEFT: Butt kick running drill in profile facing right. Jogging upright, lift one heel toward buttocks behind him, both knees pointing down, arms in running action. CENTER: Side skip facing camera. Spring to the side, knees softly bent, legs spread laterally in a wide side step, arms bent for balance and toes forward. RIGHT: Carioca crossover footwork drill facing camera. Cross the right leg OVER and IN FRONT of left leg in a sideways grapevine step, legs make a clear X, both arms reaching slightly out to sides for balance.

### straight-leg-run.webp, wicket-runs.webp (pair)

> LEFT: Straight-leg running drill in strict profile. Running tall with legs nearly straight scissoring in a small low stride, lead leg straight forward only 25 degrees off vertical with toes up, rear leg almost straight extended down slightly behind him, opposing arm drive. RIGHT: Wicket run, three-quarter view from the front, a smooth quick running stride across three very low flat short bright orange marker strips placed on the ground. One foot contacting ground in gap between markers. Tall running posture, opposite knee lifted, bent running arms. No jumping.

### goblet-squat.webp, step-up.webp, bulgarian-split-squat.webp, walking-lunge.webp (grid)

> TOP LEFT: Goblet squat at parallel, three-quarter front view, feet flat shoulder width, knees out over toes, hold ONE black kettlebell by horns close at chest with both hands, elbows down. TOP RIGHT: Bodyweight step-up mid ascent, in profile, whole leading foot flat ON TOP of a solid low gray exercise step, knee bent. Other leg extended down behind toward ground, natural arm swing. BOTTOM LEFT: Bulgarian split squat, side view. Rear foot resting up on low padded bench behind him, front foot planted on floor with front knee bent 90 degrees in deep split squat. One small dumbbell hanging down in each hand. BOTTOM RIGHT: Dumbbell walking lunge in deep lunge, three-quarter front view, both knees bent at right angles, front foot planted on ground, back knee hovering above ground, rear toes on ground, one dumbbell in each hand down by his sides. No bench.

### single-leg-romanian-deadlift.webp (pair)

> LEFT: Dumbbell Romanian deadlift, three quarter side view. Both feet planted side by side. Hips pushed back with knees slightly bent and back straight, torso hinged forward about 55 degrees from upright. Long arms hang straight DOWN with one black dumbbell in each hand close to the shins below knees. Head aligned with spine. RIGHT: Single-leg Romanian deadlift in strict profile. Balance on ONE planted leg with soft knee. OTHER leg reaches straight back horizontally in line with flat back. Torso nearly horizontal like a T. Arms hang down vertically with a dumbbell in each near planted shin. Look down.

### seated-leg-curl.webp, leg-extension.webp (pair)

> Show seated gray gym machines in side three-quarter view, blue padded seats and backrests, realistic correct positioning and simple design. Both athletes sit upright with hands holding handles beside hips. LEFT: SEATED LEG CURL. Securing pad across both thighs above knees. Knees bent, heels curled under seat, black roller BEHIND his lower legs just above heels. RIGHT: LEG EXTENSION. Both knees straightened so both legs extended FORWARD near horizontal at seat height. The front of his lower shins lifts a single padded roller across both ankles, connected with lever arm from seat.

### glute-ham-raise.webp, nordic-curl.webp (stack)

> BOTH in exact profile facing right. Both bending ONLY at knees, with knees to hips to head forming ONE STRAIGHT diagonal line. TOP: Glute ham raise on elevated GHD machine, feet locked against vertical foot plate on left between black ankle rollers, shins parallel to ground, knees pressed into large rounded pad on right. Chest leans forward about 45 degrees from upright, torso straight, arms folded at chest. Simple black steel GHD frame. BOTTOM: Nordic hamstring curl kneeling on a long thin blue floor mat. Knees together on ground. Both ankles securely pinned under one black padded horizontal roller fixed to the floor behind him. Lean whole body forward about 35 degrees from vertical FROM KNEES with hips straight and hands held in front palms open ready to catch himself.

### standing-calf-raise.webp, seated-calf-raise.webp, single-leg-calf-raise.webp (row)

> LEFT: Double leg standing calf raise in three quarter profile. One hand on gray support pole. Feet side by side on tiptoe with BOTH heels lifted very high, knees straight, upright. CENTER: Seated calf raise on a compact seated calf raise gym machine. Sit tall on a padded stool, knees bent 90 degrees. Padded lever rests across both thighs just above knees. Toes on low foot platform and both heels raised, hands on lever handles. RIGHT: Single leg standing calf raise side view. Stand very tall on TIPTOE of only one foot, heel lifted high, support leg straight, other leg bent back with shoe in air behind. Hands lightly gripping a vertical support rail.

### glute-bridge.webp, single-leg-glute-bridge.webp (stack)

> IMPORTANT Anatomical gym manual pure SIDE PROFILE, BOTH faces looking straight UP at ceiling, only one eye visible. Back of skull MUST rest flat against the floor, neck relaxed in neutral alignment. No tilting toward camera. Show the TOP of glute bridge, lying face up with head at left, arms flat on floor, shoulders AND HEAD resting flat on a long thin blue exercise mat, knees bent to 90 degrees. Hips lifted high OFF mat, torso and thighs one straight incline from shoulders up to knees. TOP: Double leg glute bridge, BOTH feet side by side flat on mat with shins vertical. Head touches mat, looks at ceiling. BOTTOM: Single leg glute bridge. ONE foot flat on mat, that knee bent. Other leg is lifted and extended straight up diagonally as a straight continuation of the elevated torso. Head touches mat, looks at ceiling.

### hip-thrust.webp, single-leg-hip-thrust.webp (stack)

> Both exercises in strict side view, head to left, feet to right. Show the TOP of a bench hip thrust. Shoulder blades resting against top edge of a low black padded exercise bench. Head up, chin tucked and hips lifted to knee height so torso and thighs horizontal and shins vertical. TOP: Barbell hip thrust, both feet planted on floor side by side. Hands steady a padded barbell laid across the hips, small round weight plates at each end. BOTTOM: Single-leg hip thrust. Bodyweight ONLY, no barbell, one foot planted on the ground and opposite knee lifted above hips with shoe in air. Hands on hips.

### wall-sit.webp (row)

> LEFT: Band terminal knee extension in side profile facing right. Stand tall with one foot slightly in front, the front knee just slightly bent. Bright red resistance band at knee height wraps around BACK of front knee and stretches horizontally forward from knee to a short gray anchored post IN FRONT of athlete. Hands on hips. CENTER: Wall sit in profile. Back flat against light gray vertical wall panel, knees bent almost 90 degrees feet flat out in front, shins vertical, arms crossed at chest, no chair. RIGHT: Lateral band walk from front, bright red flat elastic loop around BOTH thighs just above knees. Both knees slightly bent and feet planted wide in a sideways step, toes forward. Clasp hands in front.

### side-lying-hip-abduction.webp (stack)

> Both lie ON ONE SIDE facing viewer on a long thin blue exercise mat. Head to the left supported by bent arm, other hand on hip. Hips stacked. TOP: Resistance band CLAMSHELL. Knees bent at 90 degrees in front and feet stay touching together. Lift the top knee away from the lower knee so legs open like a clam. Red resistance loop stretched around both thighs just above knees. BOTTOM: Side lying hip abduction. Bottom leg straight resting on mat. Top leg straight and raised 25 degrees upward, toes forward. NO resistance band.

### assisted-single-leg-squat.webp, step-down.webp, standing-hamstring-stretch.webp (row)

> LEFT: Supported single-leg shallow squat. Three-quarter view. One hand gripping a sturdy vertical rail, hips pushed back and supporting knee flexed about 50 degrees, other foot hovering out in front. CENTER: Step-down. Front three-quarter view. Stand with ONE foot on a LOW single gray step near its side edge, knee slightly bent. OTHER foot must be off the side of the step, heel lightly touching the floor NEXT TO step, toes lifted. Hands on hips. RIGHT: Standing hamstring stretch, profile. Rest one heel slightly out in front on ground with that knee extended and toes lifted. Weight on bent back leg, hips pushed back, long spine hinged forward with hands on bent thigh.

### kneeling-hip-flexor-stretch.webp, standing-calf-stretch.webp (pair)

> LEFT: Half kneeling hip flexor stretch in side view. One knee on the floor, foot behind him, front leg bent at 90 degrees with front foot flat, hips shifted slightly forward, torso upright, hands resting on top of front thigh. RIGHT: Standing wall calf stretch in profile facing right. Both palms pressing into a vertical light gray wall. Front knee bent and rear leg straight extended far back with back heel firmly planted on ground, entire body leaning forward toward wall.

### pigeon-pose.webp (stack)

> TOP: Supine figure four glute stretch. Three quarter view. Lie on back on thin blue exercise mat, head resting on mat on the left, knees bent toward chest with both feet in air. Right ankle resting across left thigh just above knee, right knee opening out to the side. Both hands clasped behind left thigh to gently pull toward chest. BOTTOM: Yoga pigeon pose, front three-quarter angle, upright chest. Left leg stretched straight along mat behind him. Right leg bent in front, knee resting out to side on mat with right shin angled inward toward pelvis. Hips resting on blue yoga cushion. Both palms flat on mat beside him.

The built-in imagegen tool edited the exported pose from commit `226074d` using this prompt.

> Correct this IGNITE exercise card illustration. Keep the exact same friendly young male athlete, face, swept brown hair, bright blue tee, black shorts, white ankle socks, BLACK training shoes with WHITE soles, flat blue yoga mat, clean pure white background and crisp detailed 3D style. Render ONE complete full-body illustration, landscape composition. The source has an error: his front foot has turned into a blue cushion. Fix the anatomy by drawing the entire front foot in its OWN BLACK SNEAKER with white sole, laces and white sock, clearly connected to the shin and fully visible in front of his hips. There must be TWO complete separate black shoes. Demonstrate upright half pigeon stretch from a slightly elevated front three-quarter view to clearly show the bent leg. His straight back leg extends away toward the left of the frame with the top of its shoe down on the mat. His other thigh comes forward with knee resting out toward the right of the frame, the lower leg lying diagonally ACROSS THE FOREGROUND, ankle and black shoe on their side in full view near the center-left, toe pointing left. Place a small folded light gray towel under his hip BEHIND the front shoe, clearly distinct from the shoe. Long upright back, relaxed shoulders, hips squared toward the front, hands lightly touching mat either side, no hand blocking the shoe. Frame all of the mat and the whole athlete with a small white margin around. No labels, no text, no borders, no other people, no glow or blur.

### terminal-knee-extension.webp, lateral-band-walk.webp, a-skips.webp (row)

> LEFT: terminal knee extension. Side profile, tall standing facing RIGHT, one foot barely in front of other. A red elastic band anchored to an upright steel post in front of him at kneecap height and pulling horizontally on the back crease of his nearer knee, above the calf. Knee almost fully straight. Hands on hips. CENTER: Lateral band walk facing camera. Side step, feet wide, both knees bent in quarter squat, red loop resistance band stretched across MIDDLE OF THIGHS just under shorts, WELL ABOVE the kneecaps. Clasp hands at chest level. RIGHT: Track & field A-SKIP drill exact side profile facing right. Tall in a tiny hop, support leg straight down under hip with heel high on tiptoe. Opposite hip flexed 90 degrees, raised thigh parallel to floor, shin VERTICAL with foot directly below the raised knee, toes flexed UP. Opposite arm driving forward, elbows at right angles.

### figure-4-stretch.webp, clamshell.webp (stack)

> TOP: Supine figure-four hip stretch. Side view slightly from foot end. Lie completely flat on back, head resting FLAT on a blue floor mat, look straight up at ceiling. BOTH FEET OFF THE FLOOR. Raise bent left leg with shin parallel to floor, and cross right ankle over left thigh. Right knee turned outward. Thread hands to grasp behind LEFT thigh and pull toward chest. Show the clear 4 shape and two shoes in air. BOTTOM: Physical therapy side-lying banded clamshell. Three-quarter perspective slightly from above, lying on left side on blue mat. Both knees sharply BENT 90 degrees in front of hips. Feet stacked together BEHIND knees. Both hips stacked, lift right knee off left, red band stretched around thighs immediately above knees. Left hand supports head and right hand rests on hip.

### walking-cool-down.webp, b-skips.webp, romanian-deadlift.webp (row)

> LEFT: Walking cool-down, relaxed slow stroll toward the viewer, shoulders dropped, both arms loose hanging by his sides, hands open. One foot just in front of the other. Friendly calm smile. CENTER: B-skip track running drill in profile facing RIGHT. Tall in a very small hop off the ball of one supporting foot with the supporting leg almost vertical below the hips, pointing toes down. Other knee at hip height with thigh horizontal, shin extending diagonally down and forward just 30 degrees past vertical, toes lifted up. Opposite arm driving forward with running arms. RIGHT: Dumbbell Romanian deadlift, exact SIDE PROFILE facing right, straight flat spine and neck in line with torso, looking diagonally down at ground. Both feet planted side by side. Hips hinged back, knees slightly bent, back close to horizontal. Arms hang straight DOWN to hold one black dumbbell per hand very close to shins just below knees.
