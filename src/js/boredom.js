// Questions Data
const questions = [
    {
        question: "How old are you?",
        options: [
            { text: "5-8 years old", value: "young" },
            { text: "9-12 years old", value: "middle" },
            { text: "13-17 years old", value: "teen" },
            { text: "18+ years old", value: "adult" }
        ]
    },
    {
        question: "What do you want to do when you're bored?",
        options: [
            { text: "Art & Crafts", value: "art" },
            { text: "Sports & Exercise", value: "sports" },
            { text: "Games & Puzzles", value: "games" },
            { text: "Reading & Learning", value: "reading" },
            { text: "Music & Dance", value: "music" },
            { text: "Cooking & Baking", value: "cooking" },
            { text: "Outdoor Activities", value: "outdoor" },
            { text: "Technology & Coding", value: "tech" }
        ]
    }
];

// Activities Database
const activities = {
    young: {
        art: [
            { title: "Finger Painting", description: "Get some paint and paper and create colorful art with your fingers! Make handprints, patterns, or abstract designs.", videoUrl: "https://www.youtube.com/results?search_query=Finger+Painting+tutorial" },
            { title: "Paper Collage", description: "Cut out pictures from old magazines and glue them together to make a cool collage. You can make a dream board or a story!", videoUrl: "https://www.youtube.com/results?search_query=Paper+Collage+tutorial" },
            { title: "Play Dough Creations", description: "Make your own play dough or use store-bought. Create animals, shapes, or imaginary creatures!", videoUrl: "https://www.youtube.com/results?search_query=Play+Dough+Creations+tutorial" },
            { title: "Drawing Challenge", description: "Draw your favorite animal, a superhero, or try drawing something you see outside. Use crayons, markers, or colored pencils!", videoUrl: "https://www.youtube.com/results?search_query=Drawing+Challenge+tutorial" }
        ],
        sports: [
            { title: "Obstacle Course", description: "Create an obstacle course in your backyard or living room using pillows, chairs, and toys. Time yourself and try to beat your record!", videoUrl: "https://www.youtube.com/results?search_query=Obstacle+Course+tutorial" },
            { title: "Dance Party", description: "Put on your favorite music and have a dance party! Try different dance moves and make up your own!", videoUrl: "https://www.youtube.com/results?search_query=Dance+Party+tutorial" },
            { title: "Ball Games", description: "Play catch, kick a ball, or try juggling. You can practice throwing and catching with a friend or against a wall!", videoUrl: "https://www.youtube.com/results?search_query=Ball+Games+tutorial" },
            { title: "Yoga for Kids", description: "Try some simple yoga poses like tree pose, downward dog, or butterfly pose. It's fun and helps you stretch!", videoUrl: "https://www.youtube.com/results?search_query=Yoga+for+Kids+tutorial" }
        ],
        games: [
            { title: "Board Games", description: "Play your favorite board game like Candy Land, Chutes and Ladders, or Memory. Invite family members to join!", videoUrl: "https://www.youtube.com/results?search_query=Board+Games+tutorial" },
            { title: "Puzzle Time", description: "Work on a jigsaw puzzle. Start with an easy one and work your way up to harder puzzles!", videoUrl: "https://www.youtube.com/results?search_query=Puzzle+Time+tutorial" },
            { title: "Hide and Seek", description: "Play hide and seek with family or friends. You can play inside or outside!", videoUrl: "https://www.youtube.com/results?search_query=Hide+and+Seek+tutorial" },
            { title: "Card Games", description: "Learn simple card games like Go Fish, War, or Memory. These are fun to play with others!", videoUrl: "https://www.youtube.com/results?search_query=Card+Games+tutorial" }
        ],
        reading: [
            { title: "Read a Picture Book", description: "Pick out a picture book and read it yourself or ask someone to read it to you. Look at all the pictures!", videoUrl: "https://www.youtube.com/results?search_query=Read+a+Picture+Book+tutorial" },
            { title: "Create Your Own Story", description: "Write and illustrate your own story! You can make it about anything you want - adventures, animals, or magic!", videoUrl: "https://www.youtube.com/results?search_query=Create+Your+Own+Story+tutorial" },
            { title: "Visit the Library", description: "Go to your local library and pick out new books to read. Many libraries have fun activities for kids too!", videoUrl: "https://www.youtube.com/results?search_query=Visit+the+Library+tutorial" },
            { title: "Story Time", description: "Have someone read you a story, or listen to an audiobook. You can act out the story as you listen!", videoUrl: "https://www.youtube.com/results?search_query=Story+Time+tutorial" }
        ],
        music: [
            { title: "Make Instruments", description: "Create your own instruments using household items! Make a drum from a box, a shaker from a bottle with rice, or a guitar from a box and rubber bands!", videoUrl: "https://www.youtube.com/results?search_query=Make+Instruments+tutorial" },
            { title: "Sing Along", description: "Sing your favorite songs! You can sing along to music or make up your own songs about your day.", videoUrl: "https://www.youtube.com/results?search_query=Sing+Along+tutorial" },
            { title: "Dance to Music", description: "Put on different types of music and dance! Try slow music, fast music, and see how your moves change!", videoUrl: "https://www.youtube.com/results?search_query=Dance+to+Music+tutorial" },
            { title: "Music Games", description: "Play musical chairs, freeze dance, or try to guess songs. These are fun with friends and family!", videoUrl: "https://www.youtube.com/results?search_query=Music+Games+tutorial" }
        ],
        cooking: [
            { title: "Make Smoothies", description: "Blend fruits like bananas, strawberries, and blueberries with milk or yogurt to make delicious smoothies!", videoUrl: "https://www.youtube.com/results?search_query=Make+Smoothies+tutorial" },
            { title: "Decorate Cookies", description: "Bake or buy plain cookies and decorate them with frosting, sprinkles, and candy. Make them colorful and fun!", videoUrl: "https://www.youtube.com/results?search_query=Decorate+Cookies+tutorial" },
            { title: "Make Sandwiches", description: "Create fun sandwich shapes using cookie cutters. Make faces with vegetables or arrange them in creative ways!", videoUrl: "https://www.youtube.com/results?search_query=Make+Sandwiches+tutorial" },
            { title: "Simple Recipes", description: "Try making simple recipes like no-bake cookies, fruit salad, or trail mix. Always ask an adult for help!", videoUrl: "https://www.youtube.com/results?search_query=Simple+Recipes+tutorial" }
        ],
        outdoor: [
            { title: "Nature Scavenger Hunt", description: "Make a list of things to find outside like a red leaf, a smooth rock, a feather, or a flower. Go explore and find them!", videoUrl: "https://www.youtube.com/results?search_query=Nature+Scavenger+Hunt+tutorial" },
            { title: "Playground Fun", description: "Visit a playground and try all the equipment. Swing, slide, climb, and have fun!", videoUrl: "https://www.youtube.com/results?search_query=Playground+Fun+tutorial" },
            { title: "Bike Ride", description: "Go for a bike ride around your neighborhood. Make sure to wear a helmet and stay safe!", videoUrl: "https://www.youtube.com/results?search_query=Bike+Ride+tutorial" },
            { title: "Garden Helper", description: "Help plant flowers or vegetables, water plants, or pull weeds. Gardening is fun and you get to watch things grow!", videoUrl: "https://www.youtube.com/results?search_query=Garden+Helper+tutorial" }
        ],
        tech: [
            { title: "Educational Apps", description: "Play fun educational games on a tablet or computer. There are great apps for learning math, reading, and science!", videoUrl: "https://www.youtube.com/results?search_query=Educational+Apps+tutorial" },
            { title: "Take Photos", description: "Use a camera or phone to take pictures of interesting things. You can make a photo story or collage!", videoUrl: "https://www.youtube.com/results?search_query=Take+Photos+tutorial" },
            { title: "Simple Coding Games", description: "Try beginner coding games like Scratch Jr. or Code.org. You can make your own animations and games!", videoUrl: "https://www.youtube.com/results?search_query=Simple+Coding+Games+tutorial" },
            { title: "Video Call Friends", description: "Video call a friend or family member and play games together, show them your toys, or just chat!", videoUrl: "https://www.youtube.com/results?search_query=Video+Call+Friends+tutorial" }
        ]
    },
    middle: {
        art: [
            { title: "Origami", description: "Learn to fold paper into cool shapes like animals, flowers, or boxes. Start with simple designs and work your way up!", videoUrl: "https://www.youtube.com/results?search_query=Origami+tutorial" },
            { title: "Sketching & Drawing", description: "Practice drawing from observation. Try drawing your pet, a plant, or objects around your house. Use different techniques!", videoUrl: "https://www.youtube.com/results?search_query=Sketching+and+Drawing+tutorial" },
            { title: "Painting", description: "Try watercolor, acrylic, or even digital painting. Paint a landscape, portrait, or abstract art. Express your creativity!", videoUrl: "https://www.youtube.com/results?search_query=Painting+tutorial" },
            { title: "DIY Crafts", description: "Make friendship bracelets, decorate a t-shirt, create jewelry, or build something with craft supplies. The possibilities are endless!", videoUrl: "https://www.youtube.com/results?search_query=DIY+Crafts+tutorial" }
        ],
        sports: [
            { title: "Basketball Practice", description: "Practice shooting hoops, dribbling, or playing a game with friends. Work on your skills and have fun!", videoUrl: "https://www.youtube.com/results?search_query=Basketball+Practice+tutorial" },
            { title: "Soccer Skills", description: "Practice kicking, passing, and dribbling a soccer ball. Set up cones for an obstacle course or play a game!", videoUrl: "https://www.youtube.com/results?search_query=Soccer+Skills+tutorial" },
            { title: "Bike Riding", description: "Go for a bike ride, try new trails, or practice tricks. Always wear a helmet and stay safe!", videoUrl: "https://www.youtube.com/results?search_query=Bike+Riding+tutorial" },
            { title: "Jump Rope", description: "Practice jump rope tricks, learn new moves, or challenge yourself to jump for longer. It's great exercise!", videoUrl: "https://www.youtube.com/results?search_query=Jump+Rope+tutorial" }
        ],
        games: [
            { title: "Strategy Board Games", description: "Play games like Chess, Checkers, Monopoly, or Settlers of Catan. These games make you think and plan ahead!", videoUrl: "https://www.youtube.com/results?search_query=Strategy+Board+Games+tutorial" },
            { title: "Card Games", description: "Learn card games like Uno, Crazy Eights, or Poker. These are fun to play with friends and family!", videoUrl: "https://www.youtube.com/results?search_query=Card+Games+tutorial" },
            { title: "Video Games", description: "Play your favorite video games, try new ones, or challenge friends to multiplayer games. Remember to take breaks!", videoUrl: "https://www.youtube.com/results?search_query=Video+Games+tutorial" },
            { title: "Puzzle Challenges", description: "Work on Rubik's cubes, logic puzzles, or brain teasers. These are great for keeping your mind sharp!", videoUrl: "https://www.youtube.com/results?search_query=Puzzle+Challenges+tutorial" }
        ],
        reading: [
            { title: "Read a New Book", description: "Pick up a book from a genre you haven't tried before. Mystery, fantasy, adventure - explore new worlds!", videoUrl: "https://www.youtube.com/results?search_query=Read+a+New+Book+tutorial" },
            { title: "Book Club", description: "Start a book club with friends. Read the same book and discuss it together. You can meet in person or online!", videoUrl: "https://www.youtube.com/results?search_query=Book+Club+tutorial" },
            { title: "Write a Story", description: "Write your own short story or start a novel. Create interesting characters and exciting plots!", videoUrl: "https://www.youtube.com/results?search_query=Write+a+Story+tutorial" },
            { title: "Comic Books", description: "Read graphic novels or comic books. They combine great stories with amazing artwork!", videoUrl: "https://www.youtube.com/results?search_query=Comic+Books+tutorial" }
        ],
        music: [
            { title: "Learn an Instrument", description: "Practice guitar, piano, ukulele, or any instrument you're learning. Try learning a new song!", videoUrl: "https://www.youtube.com/results?search_query=Learn+an+Instrument+tutorial" },
            { title: "Create Music", description: "Use apps like GarageBand or online tools to create your own music. Experiment with different sounds!", videoUrl: "https://www.youtube.com/results?search_query=Create+Music+tutorial" },
            { title: "Music Discovery", description: "Explore new music genres and artists. Create playlists for different moods or activities!", videoUrl: "https://www.youtube.com/results?search_query=Music+Discovery+tutorial" },
            { title: "Karaoke", description: "Sing along to your favorite songs! You can use karaoke apps or just sing along to music videos.", videoUrl: "https://www.youtube.com/results?search_query=Karaoke+tutorial" }
        ],
        cooking: [
            { title: "Bake Cookies or Cupcakes", description: "Try a new cookie or cupcake recipe. Decorate them creatively and share with family or friends!", videoUrl: "https://www.youtube.com/results?search_query=Bake+Cookies+or+Cupcakes+tutorial" },
            { title: "Make Pizza", description: "Make your own pizza from scratch! Choose your favorite toppings and get creative with flavors.", videoUrl: "https://www.youtube.com/results?search_query=Make+Pizza+tutorial" },
            { title: "Smoothie Bowls", description: "Blend fruits into smoothies and top with granola, fruits, and nuts. Make them look beautiful and taste delicious!", videoUrl: "https://www.youtube.com/results?search_query=Smoothie+Bowls+tutorial" },
            { title: "Try New Recipes", description: "Find a recipe online and try making something new. Cooking is a great skill to learn!", videoUrl: "https://www.youtube.com/results?search_query=Try+New+Recipes+tutorial" }
        ],
        outdoor: [
            { title: "Hiking", description: "Go for a hike on a local trail. Explore nature, look for wildlife, and enjoy the fresh air!", videoUrl: "https://www.youtube.com/results?search_query=Hiking+tutorial" },
            { title: "Sports with Friends", description: "Organize a game of basketball, soccer, or frisbee with friends. Team sports are fun and great exercise!", videoUrl: "https://www.youtube.com/results?search_query=Sports+with+Friends+tutorial" },
            { title: "Skateboarding or Scootering", description: "Practice tricks, ride around the neighborhood, or visit a skate park. Always wear safety gear!", videoUrl: "https://www.youtube.com/results?search_query=Skateboarding+or+Scootering+tutorial" },
            { title: "Camping", description: "Set up a tent in your backyard or go camping. You can stargaze, tell stories, and enjoy nature!", videoUrl: "https://www.youtube.com/results?search_query=Camping+tutorial" }
        ],
        tech: [
            { title: "Learn Coding", description: "Try coding websites like Code.org, Scratch, or Khan Academy. Learn to make games, animations, or websites!", videoUrl: "https://www.youtube.com/results?search_query=Learn+Coding+tutorial" },
            { title: "Create Videos", description: "Make and edit videos using your phone or computer. Create vlogs, tutorials, or short films!", videoUrl: "https://www.youtube.com/results?search_query=Create+Videos+tutorial" },
            { title: "Digital Art", description: "Create digital art using apps like Procreate, Canva, or online drawing tools. The possibilities are endless!", videoUrl: "https://www.youtube.com/results?search_query=Digital+Art+tutorial" },
            { title: "Build Something", description: "Use technology to build something cool - program a robot, create a website, or design a game!", videoUrl: "https://www.youtube.com/results?search_query=Build+Something+tutorial" }
        ]
    },
    teen: {
        art: [
            { title: "Digital Art", description: "Create digital illustrations, designs, or animations using apps like Procreate, Photoshop, or free online tools.", videoUrl: "https://www.youtube.com/results?search_query=Digital+Art+tutorial" },
            { title: "Photography", description: "Take photos with your phone or camera. Experiment with different angles, lighting, and subjects. Edit them to make them pop!", videoUrl: "https://www.youtube.com/results?search_query=Photography+tutorial" },
            { title: "Painting or Drawing", description: "Practice your art skills. Try different mediums - watercolor, acrylic, charcoal, or pencil. Create a portfolio!", videoUrl: "https://www.youtube.com/results?search_query=Painting+or+Drawing+tutorial" },
            { title: "DIY Projects", description: "Make something cool - upcycle old clothes, create room decor, build furniture, or make gifts for friends.", videoUrl: "https://www.youtube.com/results?search_query=DIY+Projects+tutorial" }
        ],
        sports: [
            { title: "Workout Routine", description: "Create a workout routine that fits your interests - strength training, cardio, yoga, or sports-specific training.", videoUrl: "https://www.youtube.com/results?search_query=Workout+Routine+tutorial" },
            { title: "Team Sports", description: "Join a local sports team or organize games with friends. Basketball, soccer, volleyball - whatever you enjoy!", videoUrl: "https://www.youtube.com/results?search_query=Team+Sports+tutorial" },
            { title: "Running or Jogging", description: "Go for a run around your neighborhood or on trails. Set goals and track your progress!", videoUrl: "https://www.youtube.com/results?search_query=Running+or+Jogging+tutorial" },
            { title: "Rock Climbing", description: "Try indoor or outdoor rock climbing. It's a great full-body workout and mental challenge!", videoUrl: "https://www.youtube.com/results?search_query=Rock+Climbing+tutorial" }
        ],
        games: [
            { title: "Video Games", description: "Play your favorite games, try new ones, or challenge friends to multiplayer games. Explore different genres!", videoUrl: "https://www.youtube.com/results?search_query=Video+Games+tutorial" },
            { title: "Board Game Night", description: "Host a board game night with friends. Try strategy games, party games, or cooperative games!", videoUrl: "https://www.youtube.com/results?search_query=Board+Game+Night+tutorial" },
            { title: "Puzzle Solving", description: "Work on jigsaw puzzles, logic puzzles, or brain teasers. Great for keeping your mind sharp!", videoUrl: "https://www.youtube.com/results?search_query=Puzzle+Solving+tutorial" },
            { title: "Online Gaming", description: "Play online games with friends. Whether it's competitive or cooperative, gaming with others is fun!", videoUrl: "https://www.youtube.com/results?search_query=Online+Gaming+tutorial" }
        ],
        reading: [
            { title: "Read a Book Series", description: "Start a new book series in your favorite genre. Get lost in a new world and follow characters through multiple books!", videoUrl: "https://www.youtube.com/results?search_query=Read+a+Book+Series+tutorial" },
            { title: "Book Recommendations", description: "Ask friends or check online for book recommendations. Try genres you haven't explored before!", videoUrl: "https://www.youtube.com/results?search_query=Book+Recommendations+tutorial" },
            { title: "Write Stories or Poetry", description: "Express yourself through writing. Write short stories, poetry, or start working on a novel!", videoUrl: "https://www.youtube.com/results?search_query=Write+Stories+or+Poetry+tutorial" },
            { title: "Book Club", description: "Join or start a book club with friends. Discuss books, share thoughts, and discover new favorites together!", videoUrl: "https://www.youtube.com/results?search_query=Book+Club+tutorial" }
        ],
        music: [
            { title: "Learn an Instrument", description: "Practice guitar, piano, drums, or any instrument. Learn new songs or write your own music!", videoUrl: "https://www.youtube.com/results?search_query=Learn+an+Instrument+tutorial" },
            { title: "Music Production", description: "Create your own music using DAWs like GarageBand, FL Studio, or online tools. Experiment with beats and melodies!", videoUrl: "https://www.youtube.com/results?search_query=Music+Production+tutorial" },
            { title: "Discover New Music", description: "Explore different music genres, find new artists, and create playlists. Music discovery is endless!", videoUrl: "https://www.youtube.com/results?search_query=Discover+New+Music+tutorial" },
            { title: "Attend Concerts", description: "Check out local concerts or music events. Support local artists and discover new music live!", videoUrl: "https://www.youtube.com/results?search_query=Attend+Concerts+tutorial" }
        ],
        cooking: [
            { title: "Try New Recipes", description: "Find recipes online and try making something new. Experiment with different cuisines and cooking techniques!", videoUrl: "https://www.youtube.com/results?search_query=Try+New+Recipes+tutorial" },
            { title: "Bake Something", description: "Bake cookies, cakes, bread, or pastries. Baking is both creative and delicious!", videoUrl: "https://www.youtube.com/results?search_query=Bake+Something+tutorial" },
            { title: "Meal Prep", description: "Plan and prepare meals for the week. It's a great skill and helps you eat healthier!", videoUrl: "https://www.youtube.com/results?search_query=Meal+Prep+tutorial" },
            { title: "Cook for Friends", description: "Invite friends over and cook a meal together. It's fun and you get to enjoy good food and company!", videoUrl: "https://www.youtube.com/results?search_query=Cook+for+Friends+tutorial" }
        ],
        outdoor: [
            { title: "Hiking or Camping", description: "Explore nature through hiking or camping. Find local trails, parks, or camping spots to discover!", videoUrl: "https://www.youtube.com/results?search_query=Hiking+or+Camping+tutorial" },
            { title: "Sports Activities", description: "Play basketball, soccer, tennis, or any sport you enjoy. Organize games with friends!", videoUrl: "https://www.youtube.com/results?search_query=Sports+Activities+tutorial" },
            { title: "Adventure Activities", description: "Try rock climbing, kayaking, biking, or other adventure activities. Always prioritize safety!", videoUrl: "https://www.youtube.com/results?search_query=Adventure+Activities+tutorial" },
            { title: "Outdoor Photography", description: "Take your camera outside and capture nature, landscapes, or outdoor activities. Practice your photography skills!", videoUrl: "https://www.youtube.com/results?search_query=Outdoor+Photography+tutorial" }
        ],
        tech: [
            { title: "Learn Programming", description: "Learn to code in languages like Python, JavaScript, or HTML/CSS. Build websites, apps, or games!", videoUrl: "https://www.youtube.com/results?search_query=Learn+Programming+tutorial" },
            { title: "Video Editing", description: "Create and edit videos. Make vlogs, short films, or edit gameplay footage. Share your creations!", videoUrl: "https://www.youtube.com/results?search_query=Video+Editing+tutorial" },
            { title: "Web Development", description: "Build your own website or web app. Learn HTML, CSS, and JavaScript to create something cool!", videoUrl: "https://www.youtube.com/results?search_query=Web+Development+tutorial" },
            { title: "Tech Projects", description: "Work on tech projects - build a robot, create an app, design a game, or automate something with code!", videoUrl: "https://www.youtube.com/results?search_query=Tech+Projects+tutorial" }
        ]
    },
    adult: {
        art: [
            { title: "Painting or Drawing", description: "Take up painting or drawing as a hobby. Try different mediums and techniques. Create art for your home or to share!", videoUrl: "https://www.youtube.com/results?search_query=Painting+or+Drawing+tutorial" },
            { title: "Photography", description: "Explore photography as an art form. Take photos of landscapes, portraits, or abstract subjects. Edit and share your work!", videoUrl: "https://www.youtube.com/results?search_query=Photography+tutorial" },
            { title: "Crafting", description: "Try knitting, crocheting, woodworking, or other crafts. Make something useful or decorative!", videoUrl: "https://www.youtube.com/results?search_query=Crafting+tutorial" },
            { title: "Digital Design", description: "Learn graphic design, create digital art, or design logos and graphics. Use tools like Canva, Photoshop, or Illustrator!", videoUrl: "https://www.youtube.com/results?search_query=Digital+Design+tutorial" }
        ],
        sports: [
            { title: "Gym Workout", description: "Hit the gym for a workout session. Try strength training, cardio, or group fitness classes!", videoUrl: "https://www.youtube.com/results?search_query=Gym+Workout+tutorial" },
            { title: "Running or Cycling", description: "Go for a run or bike ride. Set distance or time goals and track your progress!", videoUrl: "https://www.youtube.com/results?search_query=Running+or+Cycling+tutorial" },
            { title: "Yoga or Pilates", description: "Practice yoga or Pilates at home or in a class. Great for flexibility, strength, and relaxation!", videoUrl: "https://www.youtube.com/results?search_query=Yoga+or+Pilates+tutorial" },
            { title: "Team Sports", description: "Join a local sports league or organize games with friends. Basketball, soccer, volleyball - stay active and social!", videoUrl: "https://www.youtube.com/results?search_query=Team+Sports+tutorial" }
        ],
        games: [
            { title: "Board Games", description: "Play strategy board games with friends or family. Games like Settlers of Catan, Ticket to Ride, or Codenames are great!", videoUrl: "https://www.youtube.com/results?search_query=Board+Games+tutorial" },
            { title: "Video Games", description: "Play your favorite video games or try new ones. Explore different genres and play with friends online!", videoUrl: "https://www.youtube.com/results?search_query=Video+Games+tutorial" },
            { title: "Puzzles", description: "Work on jigsaw puzzles, crosswords, or Sudoku. Great for relaxation and mental stimulation!", videoUrl: "https://www.youtube.com/results?search_query=Puzzles+tutorial" },
            { title: "Card Games", description: "Play card games like Poker, Bridge, or casual games with friends. Host a game night!", videoUrl: "https://www.youtube.com/results?search_query=Card+Games+tutorial" }
        ],
        reading: [
            { title: "Read a Book", description: "Pick up a book you've been wanting to read. Explore new genres or authors you haven't tried before!", videoUrl: "https://www.youtube.com/results?search_query=Read+a+Book+tutorial" },
            { title: "Join a Book Club", description: "Join a local or online book club. Discuss books with others and discover new favorites!", videoUrl: "https://www.youtube.com/results?search_query=Join+a+Book+Club+tutorial" },
            { title: "Audiobooks", description: "Listen to audiobooks while doing other activities. Great for multitasking and consuming more books!", videoUrl: "https://www.youtube.com/results?search_query=Audiobooks+tutorial" },
            { title: "Writing", description: "Start writing - journal, write stories, poetry, or start a blog. Express yourself through words!", videoUrl: "https://www.youtube.com/results?search_query=Writing+tutorial" }
        ],
        music: [
            { title: "Learn an Instrument", description: "Pick up a new instrument or practice one you know. Take lessons or learn online!", videoUrl: "https://www.youtube.com/results?search_query=Learn+an+Instrument+tutorial" },
            { title: "Music Production", description: "Create your own music using DAWs. Experiment with different genres and create original tracks!", videoUrl: "https://www.youtube.com/results?search_query=Music+Production+tutorial" },
            { title: "Concert or Live Music", description: "Attend concerts, local shows, or music festivals. Discover new artists and enjoy live performances!", videoUrl: "https://www.youtube.com/results?search_query=Concert+or+Live+Music+tutorial" },
            { title: "Music Discovery", description: "Explore new music genres and artists. Create playlists and expand your musical horizons!", videoUrl: "https://www.youtube.com/results?search_query=Music+Discovery+tutorial" }
        ],
        cooking: [
            { title: "Try New Recipes", description: "Experiment with new recipes and cuisines. Challenge yourself with complex dishes or explore different cultures through food!", videoUrl: "https://www.youtube.com/results?search_query=Try+New+Recipes+tutorial" },
            { title: "Baking", description: "Bake bread, pastries, or desserts. Baking is therapeutic and you get delicious results!", videoUrl: "https://www.youtube.com/results?search_query=Baking+tutorial" },
            { title: "Meal Planning", description: "Plan and prep meals for the week. Save time and eat healthier with organized meal planning!", videoUrl: "https://www.youtube.com/results?search_query=Meal+Planning+tutorial" },
            { title: "Cooking Classes", description: "Take a cooking class online or in person. Learn new techniques and cuisines!", videoUrl: "https://www.youtube.com/results?search_query=Cooking+Classes+tutorial" }
        ],
        outdoor: [
            { title: "Hiking", description: "Explore hiking trails in your area. Enjoy nature, get exercise, and discover beautiful views!", videoUrl: "https://www.youtube.com/results?search_query=Hiking+tutorial" },
            { title: "Outdoor Sports", description: "Play tennis, golf, basketball, or any outdoor sport. Stay active and enjoy the fresh air!", videoUrl: "https://www.youtube.com/results?search_query=Outdoor+Sports+tutorial" },
            { title: "Gardening", description: "Start a garden - grow vegetables, flowers, or herbs. Gardening is relaxing and rewarding!", videoUrl: "https://www.youtube.com/results?search_query=Gardening+tutorial" },
            { title: "Outdoor Activities", description: "Try kayaking, rock climbing, camping, or other outdoor adventures. Always prioritize safety!", videoUrl: "https://www.youtube.com/results?search_query=Outdoor+Activities+tutorial" }
        ],
        tech: [
            { title: "Learn Programming", description: "Learn to code in languages like Python, JavaScript, or others. Build projects and develop new skills!", videoUrl: "https://www.youtube.com/results?search_query=Learn+Programming+tutorial" },
            { title: "Web Development", description: "Build websites or web applications. Learn HTML, CSS, JavaScript, and frameworks!", videoUrl: "https://www.youtube.com/results?search_query=Web+Development+tutorial" },
            { title: "Tech Projects", description: "Work on tech projects - build apps, automate tasks, or create something useful with technology!", videoUrl: "https://www.youtube.com/results?search_query=Tech+Projects+tutorial" },
            { title: "Online Courses", description: "Take online courses to learn new tech skills. Platforms like Coursera, Udemy, or freeCodeCamp offer great courses!", videoUrl: "https://www.youtube.com/results?search_query=Online+Courses+tutorial" }
        ]
    }
};

// Quiz State
let currentQuestion = 0;
let answers = {};

// DOM Elements
const welcomeScreen = document.getElementById('welcome-screen');
const questionsScreen = document.getElementById('questions-screen');
const resultsScreen = document.getElementById('results-screen');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const backBtn = document.getElementById('back-btn');
const questionText = document.getElementById('question-text');
const questionNumber = document.getElementById('question-number');
const optionsContainer = document.getElementById('options-container');
const progressFill = document.getElementById('progress-fill');
const activitiesList = document.getElementById('activities-list');

// Event Listeners
startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click', restartQuiz);
backBtn.addEventListener('click', goToPreviousQuestion);

// Start Quiz
function startQuiz() {
    currentQuestion = 0;
    answers = {};
    
    welcomeScreen.classList.remove('active');
    questionsScreen.classList.add('active');
    
    showQuestion();
}

// Go to Previous Question
function goToPreviousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
    }
}

// Show Current Question
function showQuestion() {
    const question = questions[currentQuestion];
    
    questionText.textContent = question.question;
    questionNumber.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
    
    // Update progress bar
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    progressFill.style.width = `${progress}%`;
    
    // Show/hide back button
    if (currentQuestion === 0) {
        backBtn.style.display = 'none';
    } else {
        backBtn.style.display = 'block';
    }
    
    // Clear previous options
    optionsContainer.innerHTML = '';
    
    // Get previously selected answer
    const previousAnswer = answers[currentQuestion];
    
    // Create option buttons
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option.text;
        
        // Highlight if this was the previously selected answer
        if (previousAnswer && previousAnswer.value === option.value) {
            button.classList.add('selected');
        }
        
        button.addEventListener('click', () => selectOption(option));
        optionsContainer.appendChild(button);
    });
}

// Select Option
function selectOption(option) {
    // Store answer
    answers[currentQuestion] = option;
    
    // Move to next question or show results
    currentQuestion++;
    
    if (currentQuestion < questions.length) {
        setTimeout(() => {
            showQuestion();
        }, 300);
    } else {
        setTimeout(() => {
            showResults();
        }, 300);
    }
}

// Show Results
function showResults() {
    questionsScreen.classList.remove('active');
    resultsScreen.classList.add('active');
    
    // Get age and interest from answers
    const ageGroup = answers[0]?.value || 'middle';
    const interest = answers[1]?.value || 'games';
    
    // Get activities for this combination
    const suggestedActivities = activities[ageGroup]?.[interest] || activities.middle.games;
    
    // Display activities (show 4 random activities)
    const shuffled = [...suggestedActivities].sort(() => 0.5 - Math.random());
    const selectedActivities = shuffled.slice(0, 4);
    
    activitiesList.innerHTML = selectedActivities.map(activity => `
        <div class="activity-card">
            <h3>${activity.title}</h3>
            <p>${activity.description}</p>
            ${activity.videoUrl ? `
                <a href="${activity.videoUrl}" target="_blank" class="video-link">
                    📹 Search Tutorial Videos on YouTube →
                </a>
            ` : ''}
        </div>
    `).join('');
}

// Restart Quiz
function restartQuiz() {
    resultsScreen.classList.remove('active');
    welcomeScreen.classList.add('active');
    
    currentQuestion = 0;
    answers = {};
}

