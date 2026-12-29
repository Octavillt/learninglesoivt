// Oraciones de práctica, ordenadas por mundo y nivel.

export const SENTENCES = {
  // Mundo same: las tres formas iguales.
  cut: {
    past: { en: "Ana ___ the paper with small scissors yesterday.", es: "Ana cortó el papel con unas tijeras pequeñas ayer." },
    participle: { en: "He has ___ the vegetables for the soup.", es: "Él ha cortado las verduras para la sopa." },
  },
  hit: {
    past: { en: "He ___ the ball over the fence yesterday.", es: "Él bateó la pelota por encima de la barda ayer." },
    participle: { en: "She has ___ the piñata with a stick.", es: "Ella ha golpeado la piñata con un palo." },
  },
  put: {
    past: { en: "He ___ his keys on the table yesterday.", es: "Él puso sus llaves en la mesa ayer." },
    participle: { en: "She has ___ the milk in the fridge.", es: "Ella ha puesto la leche en el refrigerador." },
  },
  set: {
    past: { en: "She ___ the alarm for six last night.", es: "Ella puso la alarma para las seis anoche." },
    participle: { en: "He has ___ the table for dinner.", es: "Él ha puesto la mesa para la cena." },
  },
  let: {
    past: { en: "She ___ me borrow her umbrella yesterday.", es: "Ella me dejó usar su paraguas ayer." },
    participle: { en: "He has ___ the dog sleep inside.", es: "Él ha dejado que el perro duerma adentro." },
  },
  cost: {
    past: { en: "It ___ twenty pesos at the market yesterday.", es: "Costó veinte pesos en el mercado ayer." },
    participle: { en: "The trip has ___ us too much money.", es: "El viaje nos ha costado demasiado dinero." },
  },
  hurt: {
    past: { en: "He ___ his knee while playing yesterday.", es: "Él se lastimó la rodilla mientras jugaba ayer." },
    participle: { en: "She has ___ her back carrying boxes.", es: "Ella se ha lastimado la espalda cargando cajas." },
  },
  read: {
    past: { en: "He ___ a short story last night.", es: "Él leyó un cuento corto anoche." },
    participle: { en: "She has ___ that magazine twice.", es: "Ella ha leído esa revista dos veces." },
  },
  shut: {
    past: { en: "He ___ the gate at ten last night.", es: "Él cerró el portón a las diez anoche." },
    participle: { en: "She has ___ all the windows already.", es: "Ella ya ha cerrado todas las ventanas." },
  },
  split: {
    past: { en: "She ___ the log into two pieces yesterday.", es: "Ella partió el tronco en dos pedazos ayer." },
    participle: { en: "He has ___ the bill with his friends.", es: "Él ha dividido la cuenta con sus amigos." },
  },
  bet: {
    past: { en: "He ___ ten pesos on the game yesterday.", es: "Él apostó diez pesos al partido ayer." },
    participle: { en: "She has ___ on that team twice.", es: "Ella ha apostado a ese equipo dos veces." },
  },
  bid: {
    past: { en: "He ___ five hundred pesos at the auction yesterday.", es: "Él ofertó quinientos pesos en la subasta de ayer." },
    participle: { en: "She has ___ at every auction this year.", es: "Ella ha pujado en cada subasta este año." },
  },
  spread: {
    past: { en: "She ___ butter on the bread this morning.", es: "Ella untó mantequilla en el pan esta mañana." },
    participle: { en: "He has ___ the map on the floor.", es: "Él ha extendido el mapa en el piso." },
  },
  sweat: {
    past: { en: "He ___ a lot during the match yesterday.", es: "Él sudó mucho durante el partido de ayer." },
    participle: { en: "She has ___ in this heat all afternoon.", es: "Ella ha sudado con este calor toda la tarde." },
  },
  wet: {
    past: { en: "She ___ her hair before the haircut yesterday.", es: "Ella se mojó el cabello antes del corte de ayer." },
    participle: { en: "He has ___ the plants with the hose.", es: "Él ha mojado las plantas con la manguera." },
  },
  cast: {
    past: { en: "He ___ his fishing line into the lake yesterday.", es: "Él lanzó su línea de pesca al lago ayer." },
    participle: { en: "She has ___ the seeds into the garden.", es: "Ella ha lanzado las semillas al jardín." },
  },
  broadcast: {
    past: { en: "The station ___ the soccer match last night.", es: "La estación transmitió el partido de fútbol anoche." },
    participle: { en: "The channel has ___ this program before.", es: "El canal ha transmitido este programa antes." },
  },
  burst: {
    past: { en: "The balloon ___ during the party yesterday.", es: "El globo reventó durante la fiesta de ayer." },
    participle: { en: "One of the tires has ___ again.", es: "Una de las llantas se ha reventado otra vez." },
  },
  knit: {
    past: { en: "She ___ a warm scarf last winter.", es: "Ella tejió una bufanda calientita el invierno pasado." },
    participle: { en: "He has ___ these socks by hand.", es: "Él ha tejido estos calcetines a mano." },
  },
  thrust: {
    past: { en: "He ___ the heavy door open yesterday.", es: "Él abrió la puerta pesada de un empujón ayer." },
    participle: { en: "The machine has ___ the boat forward.", es: "La máquina ha impulsado el barco hacia adelante." },
  },

  // Mundo back: el participio vuelve a la base.
  come: {
    past: { en: "He ___ to my house last night.", es: "Él vino a mi casa anoche." },
    participle: { en: "They have ___ here for the party.", es: "Han venido aquí para la fiesta." },
  },
  become: {
    past: { en: "She ___ a doctor in 2020.", es: "Ella se convirtió en doctora en 2020." },
    participle: { en: "He has ___ very good at chess.", es: "Él se ha vuelto muy bueno para el ajedrez." },
  },
  overcome: {
    past: { en: "He ___ his fear of water last summer.", es: "Él superó su miedo al agua el verano pasado." },
    participle: { en: "She has ___ many problems this year.", es: "Ella ha superado muchos problemas este año." },
  },
  run: {
    past: { en: "He ___ five kilometers this morning.", es: "Él corrió cinco kilómetros esta mañana." },
    participle: { en: "She has ___ in two races this month.", es: "Ella ha corrido en dos carreras este mes." },
  },

  // Mundo regular: pasado y participio con -ed.
  work: {
    past: { en: "Luis ___ at a bakery last year.", es: "Luis trabajó en una panadería el año pasado." },
    participle: { en: "She has ___ here since January.", es: "Ella ha trabajado aquí desde enero." },
  },
  walk: {
    past: { en: "We ___ along the beach yesterday.", es: "Caminamos por la playa ayer." },
    participle: { en: "They have ___ to school all week.", es: "Han caminado a la escuela toda la semana." },
  },
  talk: {
    past: { en: "I ___ with my aunt last night.", es: "Platiqué con mi tía anoche." },
    participle: { en: "We have ___ about the trip already.", es: "Ya hemos platicado sobre el viaje." },
  },
  ask: {
    past: { en: "She ___ for directions two minutes ago.", es: "Ella pidió indicaciones hace dos minutos." },
    participle: { en: "Diego has ___ the same question twice.", es: "Diego ha hecho la misma pregunta dos veces." },
  },
  help: {
    past: { en: "You ___ me with my bags yesterday.", es: "Me ayudaste con mis bolsas ayer." },
    participle: { en: "My cousins have ___ with the food.", es: "Mis primos han ayudado con la comida." },
  },
  cook: {
    past: { en: "Dad ___ chicken soup last Sunday.", es: "Papá cocinó sopa de pollo el domingo pasado." },
    participle: { en: "I have ___ rice for everyone.", es: "He cocinado arroz para todos." },
  },
  watch: {
    past: { en: "We ___ a funny movie last night.", es: "Vimos una película divertida anoche." },
    participle: { en: "She has ___ that show three times.", es: "Ella ha visto ese programa tres veces." },
  },
  wash: {
    past: { en: "He ___ the dishes after breakfast yesterday.", es: "Él lavó los platos después del desayuno ayer." },
    participle: { en: "The car was ___ this morning.", es: "El coche fue lavado esta mañana." },
  },
  finish: {
    past: { en: "They ___ their chores an hour ago.", es: "Terminaron sus quehaceres hace una hora." },
    participle: { en: "I have ___ my work for today.", es: "He terminado mi trabajo por hoy." },
  },
  push: {
    past: { en: "She ___ the door open just now.", es: "Ella empujó la puerta para abrirla hace un momento." },
    participle: { en: "The cart was ___ into the garage.", es: "El carrito fue empujado al garaje." },
  },
  fix: {
    past: { en: "My uncle ___ my bike last weekend.", es: "Mi tío arregló mi bicicleta el fin de semana pasado." },
    participle: { en: "He has ___ the kitchen sink already.", es: "Él ya ha arreglado el fregadero de la cocina." },
  },
  kiss: {
    past: { en: "She ___ her grandmother goodbye yesterday.", es: "Ella besó a su abuela para despedirse ayer." },
    participle: { en: "The puppy has ___ everyone today.", es: "El cachorro ha besado a todos hoy." },
  },
  like: {
    past: { en: "I ___ the new restaurant yesterday.", es: "Me gustó el restaurante nuevo ayer." },
    participle: { en: "We have ___ this park since childhood.", es: "Nos ha gustado este parque desde la infancia." },
  },
  hope: {
    past: { en: "We ___ for a sunny day yesterday.", es: "Ayer esperamos que el día fuera soleado." },
    participle: { en: "They have ___ for a call all week.", es: "Han tenido la esperanza de recibir una llamada toda la semana." },
  },
  dance: {
    past: { en: "My sister ___ at the party last night.", es: "Mi hermana bailó en la fiesta anoche." },
    participle: { en: "We have ___ together at many weddings.", es: "Hemos bailado juntos en muchas bodas." },
  },
  practice: {
    past: { en: "He ___ soccer after lunch yesterday.", es: "Él practicó fútbol después de comer ayer." },
    participle: { en: "She has ___ the guitar every morning.", es: "Ella ha practicado con la guitarra cada mañana." },
  },
  stop: {
    past: { en: "The bus ___ near my house yesterday.", es: "El autobús se detuvo cerca de mi casa ayer." },
    participle: { en: "The rain has ___ for a moment.", es: "La lluvia se ha detenido por un momento." },
  },
  jump: {
    past: { en: "The dog ___ over the small fence yesterday.", es: "El perro saltó por encima de la barda pequeña ayer." },
    participle: { en: "My cat has ___ onto the table again.", es: "Mi gato ha saltado a la mesa otra vez." },
  },
  laugh: {
    past: { en: "We ___ at the joke last night.", es: "Nos reímos del chiste anoche." },
    participle: { en: "The baby has ___ all morning.", es: "El bebé se ha reído toda la mañana." },
  },
  "look up": {
    past: { en: "She ___ the address online last night.", es: "Ella buscó la dirección en internet anoche." },
    participle: { en: "I have ___ that word twice today.", es: "Hoy he buscado esa palabra dos veces." },
  },
  bark: {
    past: { en: "Their dog ___ at the mail carrier yesterday.", es: "Su perro le ladró al cartero ayer." },
    participle: { en: "The neighbor's dog has ___ all night.", es: "El perro del vecino ha ladrado toda la noche." },
  },
  erase: {
    past: { en: "He ___ the wrong number just now.", es: "Él borró el número equivocado hace un momento." },
    participle: { en: "The name was ___ from the list.", es: "El nombre fue borrado de la lista." },
  },
  stretch: {
    past: { en: "She ___ her arms before running yesterday.", es: "Ella estiró los brazos antes de correr ayer." },
    participle: { en: "The cat has ___ in the sun.", es: "El gato se ha estirado al sol." },
  },
  want: {
    past: { en: "I ___ some ice cream yesterday afternoon.", es: "Quise un poco de helado ayer por la tarde." },
    participle: { en: "She has ___ a dog for years.", es: "Ella ha querido tener un perro durante años." },
  },
  need: {
    past: { en: "We ___ more milk two days ago.", es: "Nos hizo falta más leche hace dos días." },
    participle: { en: "He has ___ help with this box.", es: "Él ha necesitado ayuda con esta caja." },
  },
  wait: {
    past: { en: "They ___ for the bus yesterday morning.", es: "Esperaron el autobús ayer por la mañana." },
    participle: { en: "I have ___ here for twenty minutes.", es: "He esperado aquí durante veinte minutos." },
  },
  start: {
    past: { en: "The movie ___ at seven last night.", es: "La película empezó a las siete anoche." },
    participle: { en: "The game has ___ already.", es: "El juego ya ha empezado." },
  },
  visit: {
    past: { en: "My cousins ___ Oaxaca last summer.", es: "Mis primos visitaron Oaxaca el verano pasado." },
    participle: { en: "We have ___ that museum twice.", es: "Hemos visitado ese museo dos veces." },
  },
  hate: {
    past: { en: "She ___ the cold weather last winter.", es: "Ella odió el clima frío el invierno pasado." },
    participle: { en: "I have ___ this song for years.", es: "He odiado esta canción durante años." },
  },
  decide: {
    past: { en: "They ___ to stay home last night.", es: "Decidieron quedarse en casa anoche." },
    participle: { en: "We have ___ to paint the kitchen.", es: "Hemos decidido pintar la cocina." },
  },
  paint: {
    past: { en: "Dad ___ the fence white last weekend.", es: "Papá pintó la barda de blanco el fin de semana pasado." },
    participle: { en: "The walls were ___ light blue.", es: "Las paredes fueron pintadas de azul claro." },
  },
  lift: {
    past: { en: "He ___ the heavy box this morning.", es: "Él levantó la caja pesada esta mañana." },
    participle: { en: "She has ___ the corner of the rug.", es: "Ella ha levantado la esquina del tapete." },
  },
  mind: {
    past: { en: "I ___ the loud music last night.", es: "La música fuerte me molestó anoche." },
    participle: { en: "She has never ___ the noise.", es: "A ella nunca le ha molestado el ruido." },
  },
  avoid: {
    past: { en: "He ___ the puddles on his walk yesterday.", es: "Él evitó los charcos en su caminata de ayer." },
    participle: { en: "We have ___ that street since the accident.", es: "Hemos evitado esa calle desde el accidente." },
  },
  suggest: {
    past: { en: "She ___ a different restaurant yesterday.", es: "Ella sugirió un restaurante diferente ayer." },
    participle: { en: "He has ___ a good place for lunch.", es: "Él ha sugerido un buen lugar para comer." },
  },
  twist: {
    past: { en: "She ___ her ankle during the game yesterday.", es: "Ella se torció el tobillo durante el partido de ayer." },
    participle: { en: "The boy has ___ the wet towel again.", es: "El niño ha torcido la toalla mojada otra vez." },
  },
  waste: {
    past: { en: "We ___ too much water last summer.", es: "Desperdiciamos demasiada agua el verano pasado." },
    participle: { en: "She has ___ all her money again.", es: "Ella ha malgastado todo su dinero otra vez." },
  },
  play: {
    past: { en: "The kids ___ soccer in the park yesterday.", es: "Los niños jugaron fútbol en el parque ayer." },
    participle: { en: "She has ___ the piano for two years.", es: "Ella ha tocado el piano durante dos años." },
  },
  call: {
    past: { en: "He ___ his mom after dinner yesterday.", es: "Él llamó a su mamá después de cenar ayer." },
    participle: { en: "I have ___ the dentist twice today.", es: "Hoy he llamado al dentista dos veces." },
  },
  clean: {
    past: { en: "We ___ the patio last Saturday morning.", es: "Limpiamos el patio el sábado pasado por la mañana." },
    participle: { en: "The windows were ___ yesterday afternoon.", es: "Las ventanas fueron limpiadas ayer por la tarde." },
  },
  open: {
    past: { en: "She ___ the window an hour ago.", es: "Ella abrió la ventana hace una hora." },
    participle: { en: "The store has ___ its doors already.", es: "La tienda ya ha abierto sus puertas." },
  },
  "listen to": {
    past: { en: "I ___ a podcast on the bus yesterday.", es: "Escuché un pódcast en el autobús ayer." },
    participle: { en: "We have ___ this song all morning.", es: "Hemos escuchado esta canción toda la mañana." },
  },
  enjoy: {
    past: { en: "They ___ the fair last weekend.", es: "Disfrutaron la feria el fin de semana pasado." },
    participle: { en: "We have ___ every day of our vacation.", es: "Hemos disfrutado cada día de nuestras vacaciones." },
  },
  live: {
    past: { en: "My aunt ___ in Guadalajara in 2019.", es: "Mi tía vivió en Guadalajara en 2019." },
    participle: { en: "They have ___ here since March.", es: "Han vivido aquí desde marzo." },
  },
  love: {
    past: { en: "She ___ the tamales yesterday.", es: "A ella le encantaron los tamales ayer." },
    participle: { en: "I have ___ this town since childhood.", es: "Me ha encantado este pueblo desde mi infancia." },
  },
  use: {
    past: { en: "He ___ my phone a minute ago.", es: "Él usó mi teléfono hace un minuto." },
    participle: { en: "We have ___ this old stove for years.", es: "Hemos usado esta estufa vieja durante años." },
  },
  close: {
    past: { en: "They ___ the shop early yesterday.", es: "Cerraron la tienda temprano ayer." },
    participle: { en: "The bank was ___ at noon today.", es: "El banco fue cerrado al mediodía de hoy." },
  },
  move: {
    past: { en: "We ___ to Puebla two years ago.", es: "Nos mudamos a Puebla hace dos años." },
    participle: { en: "She has ___ the sofa closer to the window.", es: "Ella ha movido el sofá más cerca de la ventana." },
  },
  save: {
    past: { en: "I ___ enough money last year.", es: "Ahorré suficiente dinero el año pasado." },
    participle: { en: "He has ___ the file on his computer.", es: "Él ha guardado el archivo en su computadora." },
  },
  study: {
    past: { en: "She ___ English last night.", es: "Ella estudió inglés anoche." },
    participle: { en: "We have ___ together for three months.", es: "Hemos estudiado juntos durante tres meses." },
  },
  carry: {
    past: { en: "He ___ the groceries inside just now.", es: "Él llevó las compras adentro hace un momento." },
    participle: { en: "She has ___ that heavy bag all day.", es: "Ella ha cargado esa bolsa pesada todo el día." },
  },
  cry: {
    past: { en: "The baby ___ a lot last night.", es: "El bebé lloró mucho anoche." },
    participle: { en: "She has ___ since she heard the news.", es: "Ella ha llorado desde que escuchó la noticia." },
  },
  plan: {
    past: { en: "They ___ the trip last month.", es: "Planearon el viaje el mes pasado." },
    participle: { en: "We have ___ a small party for Mom.", es: "Hemos planeado una fiesta pequeña para mamá." },
  },
  hug: {
    past: { en: "Dad ___ me before my trip yesterday.", es: "Papá me abrazó antes de mi viaje de ayer." },
    participle: { en: "She has ___ her dog every morning.", es: "Ella ha abrazado a su perro cada mañana." },
  },
  prefer: {
    past: { en: "I ___ tea with my breakfast yesterday.", es: "Ayer preferí té con mi desayuno." },
    participle: { en: "She has ___ window seats since childhood.", es: "Ella ha preferido los asientos junto a la ventana desde la infancia." },
  },
  answer: {
    past: { en: "He ___ my message an hour ago.", es: "Él contestó mi mensaje hace una hora." },
    participle: { en: "She has ___ all my questions today.", es: "Ella ha contestado todas mis preguntas hoy." },
  },
  borrow: {
    past: { en: "I ___ my brother's bike last Saturday.", es: "Le pedí prestada la bicicleta a mi hermano el sábado pasado." },
    participle: { en: "She has ___ this umbrella before.", es: "Ella ha pedido prestado este paraguas antes." },
  },
  earn: {
    past: { en: "He ___ extra money last weekend.", es: "Él ganó dinero extra el fin de semana pasado." },
    participle: { en: "She has ___ enough for a new phone.", es: "Ella ha ganado lo suficiente para un teléfono nuevo." },
  },
  turn: {
    past: { en: "The car ___ left at the corner yesterday.", es: "El coche dio vuelta a la izquierda en la esquina ayer." },
    participle: { en: "She has ___ the key twice already.", es: "Ella ya ha girado la llave dos veces." },
  },
  continue: {
    past: { en: "They ___ their walk after the rain yesterday.", es: "Continuaron su caminata después de la lluvia de ayer." },
    participle: { en: "We have ___ our conversation over lunch.", es: "Hemos continuado nuestra conversación durante la comida." },
  },
  manage: {
    past: { en: "She ___ the small shop last year.", es: "Ella administró la tienda pequeña el año pasado." },
    participle: { en: "He has ___ the family business since April.", es: "Él ha dirigido el negocio familiar desde abril." },
  },
  climb: {
    past: { en: "We ___ the hill last Sunday morning.", es: "Escalamos la colina el domingo pasado por la mañana." },
    participle: { en: "The cat has ___ onto the roof again.", es: "El gato se ha trepado al techo otra vez." },
  },
  pull: {
    past: { en: "The child ___ my sleeve just now.", es: "El niño me jaló la manga hace un momento." },
    participle: { en: "They have ___ the weeds from the garden.", es: "Han arrancado la maleza del jardín." },
  },
  purr: {
    past: { en: "My cat ___ on my lap last night.", es: "Mi gato ronroneó en mi regazo anoche." },
    participle: { en: "The kitten has ___ since we arrived.", es: "El gatito ha ronroneado desde que llegamos." },
  },
  meow: {
    past: { en: "The cat ___ at the door this morning.", es: "El gato maulló en la puerta esta mañana." },
    participle: { en: "That kitten has ___ all afternoon.", es: "Ese gatito ha maullado toda la tarde." },
  },
  seem: {
    past: { en: "She ___ tired after the trip yesterday.", es: "Ella se veía cansada después del viaje de ayer." },
    participle: { en: "She has ___ happier since Monday.", es: "Ella se ha visto más contenta desde el lunes." },
  },
  travel: {
    past: { en: "They ___ to Mérida last month.", es: "Viajaron a Mérida el mes pasado." },
    participle: { en: "We have ___ by train twice this year.", es: "Hemos viajado en tren dos veces este año." },
  },

  // Mundo twins: pasado y participio iguales.
  buy: {
    past: { en: "I ___ some fresh fruit yesterday morning.", es: "Compré fruta fresca ayer por la mañana." },
    participle: { en: "She has ___ a new backpack for her trip.", es: "Ella ha comprado una mochila nueva para su viaje." },
  },
  bring: {
    past: { en: "He ___ his lunch to work yesterday.", es: "Él llevó su comida al trabajo ayer." },
    participle: { en: "They have ___ enough water for everyone.", es: "Han traído suficiente agua para todos." },
  },
  think: {
    past: { en: "I ___ about you last night.", es: "Pensé en ti anoche." },
    participle: { en: "We have ___ of a better plan.", es: "Hemos pensado en un plan mejor." },
  },
  catch: {
    past: { en: "She ___ the ball with one hand yesterday.", es: "Ella atrapó la pelota con una mano ayer." },
    participle: { en: "We have ___ several fish at the lake.", es: "Hemos atrapado varios peces en el lago." },
  },
  teach: {
    past: { en: "My aunt ___ me to swim last summer.", es: "Mi tía me enseñó a nadar el verano pasado." },
    participle: { en: "He has ___ music to children for years.", es: "Él ha enseñado música a niños durante años." },
  },
  fight: {
    past: { en: "They ___ over the remote last night.", es: "Se pelearon por el control anoche." },
    participle: { en: "The two brothers have ___ over a toy.", es: "Los dos hermanos se han peleado por un juguete." },
  },
  have: {
    past: { en: "I ___ a great time yesterday.", es: "La pasé muy bien ayer." },
    participle: { en: "She has ___ a dog since March.", es: "Ella ha tenido un perro desde marzo." },
  },
  make: {
    past: { en: "Mom ___ a chocolate cake last Saturday.", es: "Mamá hizo un pastel de chocolate el sábado pasado." },
    participle: { en: "We have ___ enough food for the guests.", es: "Hemos hecho suficiente comida para los invitados." },
  },
  say: {
    past: { en: "He ___ hello to everyone this morning.", es: "Él les dijo hola a todos esta mañana." },
    participle: { en: "She has ___ her name twice already.", es: "Ella ya ha dicho su nombre dos veces." },
  },
  pay: {
    past: { en: "I ___ the bill after lunch yesterday.", es: "Pagué la cuenta después de comer ayer." },
    participle: { en: "They have ___ for the tickets already.", es: "Ya han pagado los boletos." },
  },
  hear: {
    past: { en: "We ___ a strange noise last night.", es: "Oímos un ruido extraño anoche." },
    participle: { en: "I have ___ that song on the radio.", es: "He oído esa canción en la radio." },
  },
  lay: {
    past: { en: "She ___ the baby on the bed yesterday.", es: "Ella acostó al bebé en la cama ayer." },
    participle: { en: "He has ___ his coat on the chair.", es: "Él ha puesto su abrigo en la silla." },
  },
  tell: {
    past: { en: "Marco ___ me a secret last night.", es: "Marco me contó un secreto anoche." },
    participle: { en: "He has ___ us the truth already.", es: "Él ya nos ha dicho la verdad." },
  },
  sell: {
    past: { en: "They ___ fresh bread at the market yesterday.", es: "Vendieron pan fresco en el mercado ayer." },
    participle: { en: "She has ___ her old bike already.", es: "Ella ya ha vendido su bicicleta vieja." },
  },
  hold: {
    past: { en: "He ___ my hand in the crowd yesterday.", es: "Él me tomó de la mano entre la gente ayer." },
    participle: { en: "She has ___ the door for me twice.", es: "Ella me ha sostenido la puerta dos veces." },
  },
  stand: {
    past: { en: "We ___ under a tree during the rain yesterday.", es: "Estuvimos de pie bajo un árbol durante la lluvia de ayer." },
    participle: { en: "He has ___ there for an hour.", es: "Él ha estado de pie ahí durante una hora." },
  },
  understand: {
    past: { en: "I ___ the instructions yesterday afternoon.", es: "Entendí las instrucciones ayer por la tarde." },
    participle: { en: "She has ___ the joke at last.", es: "Ella por fin ha entendido el chiste." },
  },
  "stand up": {
    past: { en: "He ___ to give me his seat yesterday.", es: "Él se puso de pie para darme su asiento ayer." },
    participle: { en: "They have ___ to sing the anthem.", es: "Se han puesto de pie para cantar el himno." },
  },
  keep: {
    past: { en: "I ___ the ticket in my wallet yesterday.", es: "Guardé el boleto en mi cartera ayer." },
    participle: { en: "She has ___ the photo for many years.", es: "Ella ha conservado esa foto durante muchos años." },
  },
  sleep: {
    past: { en: "The baby ___ for ten hours last night.", es: "El bebé durmió diez horas anoche." },
    participle: { en: "I have ___ well this whole week.", es: "He dormido bien toda esta semana." },
  },
  feel: {
    past: { en: "I ___ sick after lunch yesterday.", es: "Me sentí mal después de comer ayer." },
    participle: { en: "She has ___ much better since Tuesday.", es: "Ella se ha sentido mucho mejor desde el martes." },
  },
  sweep: {
    past: { en: "He ___ the kitchen floor this morning.", es: "Él barrió el piso de la cocina esta mañana." },
    participle: { en: "The porch was ___ an hour ago.", es: "El porche fue barrido hace una hora." },
  },
  weep: {
    past: { en: "She ___ during the sad movie last night.", es: "Ella lloró durante la película triste anoche." },
    participle: { en: "The child has ___ for his lost toy.", es: "El niño ha llorado por su juguete perdido." },
  },
  creep: {
    past: { en: "The baby ___ across the floor yesterday.", es: "El bebé se arrastró por el piso ayer." },
    participle: { en: "The cat has ___ under the sofa again.", es: "El gato se ha arrastrado debajo del sofá otra vez." },
  },
  send: {
    past: { en: "I ___ you a message last night.", es: "Te envié un mensaje anoche." },
    participle: { en: "She has ___ the package to her cousin.", es: "Ella le ha enviado el paquete a su primo." },
  },
  spend: {
    past: { en: "We ___ the weekend at the beach last month.", es: "Pasamos el fin de semana en la playa el mes pasado." },
    participle: { en: "They have ___ all their savings on repairs.", es: "Han gastado todos sus ahorros en reparaciones." },
  },
  lend: {
    past: { en: "He ___ me his jacket last night.", es: "Él me prestó su chamarra anoche." },
    participle: { en: "She has ___ her bike to a friend.", es: "Ella le ha prestado su bicicleta a un amigo." },
  },
  bend: {
    past: { en: "He ___ the wire into a circle yesterday.", es: "Él dobló el alambre para formar un círculo ayer." },
    participle: { en: "She has ___ her knees during the exercise.", es: "Ella ha flexionado las rodillas durante el ejercicio." },
  },
  build: {
    past: { en: "They ___ a small house last year.", es: "Construyeron una casa pequeña el año pasado." },
    participle: { en: "He has ___ a table for the patio.", es: "Él ha construido una mesa para el patio." },
  },
  mean: {
    past: { en: "I ___ to call you last night.", es: "Tenía la intención de llamarte anoche." },
    participle: { en: "She has ___ to visit you for months.", es: "Ella ha tenido la intención de visitarte durante meses." },
  },
  meet: {
    past: { en: "I ___ my best friend in 2018.", es: "Conocí a mi mejor amigo en 2018." },
    participle: { en: "We have ___ at this cafe many times.", es: "Nos hemos encontrado en esta cafetería muchas veces." },
  },
  feed: {
    past: { en: "She ___ the chickens early this morning.", es: "Ella alimentó a las gallinas temprano esta mañana." },
    participle: { en: "He has ___ the dog twice today.", es: "Él le ha dado de comer al perro dos veces hoy." },
  },
  lead: {
    past: { en: "She ___ our team to victory last Saturday.", es: "Ella llevó a nuestro equipo a la victoria el sábado pasado." },
    participle: { en: "He has ___ the group since January.", es: "Él ha dirigido el grupo desde enero." },
  },
  bleed: {
    past: { en: "My nose ___ for a minute yesterday.", es: "Me sangró la nariz durante un minuto ayer." },
    participle: { en: "His finger has ___ a little again.", es: "Su dedo ha sangrado un poco otra vez." },
  },
  breed: {
    past: { en: "They ___ rabbits on their farm last year.", es: "Criaron conejos en su granja el año pasado." },
    participle: { en: "She has ___ canaries for several years.", es: "Ella ha criado canarios durante varios años." },
  },
  speed: {
    past: { en: "The car ___ past us on the highway yesterday.", es: "El coche pasó junto a nosotros a toda velocidad en la carretera ayer." },
    participle: { en: "The ambulance has ___ through the empty streets.", es: "La ambulancia ha ido a toda velocidad por las calles vacías." },
  },
  leave: {
    past: { en: "She ___ her purse on the bus yesterday.", es: "Ella dejó su bolsa en el autobús ayer." },
    participle: { en: "He has ___ some food for his sister.", es: "Él ha dejado algo de comida para su hermana." },
  },
  lose: {
    past: { en: "I ___ my keys at the park yesterday.", es: "Perdí mis llaves en el parque ayer." },
    participle: { en: "She has ___ her favorite earring again.", es: "Ella ha perdido su arete favorito otra vez." },
  },
  sit: {
    past: { en: "We ___ near the window last night.", es: "Nos sentamos cerca de la ventana anoche." },
    participle: { en: "He has ___ in that chair all afternoon.", es: "Él ha estado sentado en esa silla toda la tarde." },
  },
  win: {
    past: { en: "Our team ___ the game last Sunday.", es: "Nuestro equipo ganó el partido el domingo pasado." },
    participle: { en: "She has ___ two medals this year.", es: "Ella ha ganado dos medallas este año." },
  },
  shoot: {
    past: { en: "He ___ an arrow at the target yesterday.", es: "Él disparó una flecha hacia el blanco ayer." },
    participle: { en: "She has ___ arrows since she was young.", es: "Ella ha disparado flechas desde que era joven." },
  },
  light: {
    past: { en: "He ___ the candles before dinner yesterday.", es: "Él encendió las velas antes de la cena de ayer." },
    participle: { en: "She has ___ the lamp in the hallway.", es: "Ella ha encendido la lámpara del pasillo." },
  },
  find: {
    past: { en: "I ___ ten pesos on the sidewalk yesterday.", es: "Encontré diez pesos en la banqueta ayer." },
    participle: { en: "She has ___ her missing earring at last.", es: "Ella por fin ha encontrado su arete perdido." },
  },
  grind: {
    past: { en: "He ___ the coffee beans this morning.", es: "Él molió los granos de café esta mañana." },
    participle: { en: "The pepper was ___ just before dinner.", es: "La pimienta fue molida justo antes de la cena." },
  },
  bind: {
    past: { en: "She ___ the papers with a red string yesterday.", es: "Ella ató los papeles con un hilo rojo ayer." },
    participle: { en: "The books were ___ by hand in 1999.", es: "Los libros fueron encuadernados a mano en 1999." },
  },
  wind: {
    past: { en: "He ___ the old clock last night.", es: "Él le dio cuerda al reloj viejo anoche." },
    participle: { en: "She has ___ the wool into a ball.", es: "Ella ha enrollado la lana en una bola." },
  },
  shine: {
    past: { en: "The sun ___ over the beach yesterday morning.", es: "El sol brilló sobre la playa ayer por la mañana." },
    participle: { en: "The moon has ___ brightly all night.", es: "La luna ha brillado intensamente toda la noche." },
  },
  seek: {
    past: { en: "They ___ shade under a big tree yesterday.", es: "Buscaron sombra bajo un árbol grande ayer." },
    participle: { en: "She has ___ help with her new business.", es: "Ella ha buscado ayuda con su nuevo negocio." },
  },
  hang: {
    past: { en: "She ___ the picture above the sofa yesterday.", es: "Ella colgó el cuadro arriba del sofá ayer." },
    participle: { en: "He has ___ his jacket behind the door.", es: "Él ha colgado su chamarra detrás de la puerta." },
  },
  stick: {
    past: { en: "He ___ the stamp on the envelope yesterday.", es: "Él pegó la estampilla en el sobre ayer." },
    participle: { en: "She has ___ a note on the fridge.", es: "Ella ha pegado una nota en el refrigerador." },
  },
  dig: {
    past: { en: "They ___ a small hole in the garden yesterday.", es: "Cavaron un hoyo pequeño en el jardín ayer." },
    participle: { en: "The dog has ___ under the fence again.", es: "El perro ha cavado debajo de la barda otra vez." },
  },
  strike: {
    past: { en: "The clock ___ twelve last night.", es: "El reloj dio las doce anoche." },
    participle: { en: "Lightning has ___ that old tree twice.", es: "Un rayo ha caído sobre ese árbol viejo dos veces." },
  },
  spin: {
    past: { en: "The dancer ___ around twice last night.", es: "La bailarina giró dos veces anoche." },
    participle: { en: "She has ___ the wool into fine thread.", es: "Ella ha hilado la lana para hacer un hilo fino." },
  },
  "hang out": {
    past: { en: "I ___ with my cousins last Sunday.", es: "Pasé el rato con mis primos el domingo pasado." },
    participle: { en: "They have ___ at this cafe for years.", es: "Han pasado el rato en esta cafetería durante años." },
  },
  sting: {
    past: { en: "A bee ___ me in the garden yesterday.", es: "Una abeja me picó en el jardín ayer." },
    participle: { en: "A wasp has ___ my dog on the nose.", es: "Una avispa ha picado a mi perro en la nariz." },
  },
  swing: {
    past: { en: "The kids ___ in the park yesterday afternoon.", es: "Los niños se columpiaron en el parque ayer por la tarde." },
    participle: { en: "She has ___ in this park many times.", es: "Ella se ha columpiado en este parque muchas veces." },
  },
  cling: {
    past: { en: "The child ___ to his mother yesterday.", es: "El niño se aferró a su mamá ayer." },
    participle: { en: "The wet shirt has ___ to my back.", es: "La camisa mojada se me ha pegado a la espalda." },
  },
  wring: {
    past: { en: "She ___ the wet towel over the sink yesterday.", es: "Ella escurrió la toalla mojada sobre el fregadero ayer." },
    participle: { en: "He has ___ his wet socks by hand.", es: "Él ha escurrido sus calcetines mojados a mano." },
  },
  slide: {
    past: { en: "The child ___ down the hill yesterday.", es: "El niño se deslizó colina abajo ayer." },
    participle: { en: "The box has ___ across the smooth floor.", es: "La caja se ha deslizado por el piso liso." },
  },
  spit: {
    past: { en: "He ___ the watermelon seeds into a napkin yesterday.", es: "Él escupió las semillas de sandía en una servilleta ayer." },
    participle: { en: "She has ___ the bitter medicine into the sink.", es: "Ella ha escupido la medicina amarga en el fregadero." },
  },
  learn: {
    past: { en: "I ___ a new word yesterday.", es: "Aprendí una palabra nueva ayer." },
    participle: { en: "She has ___ to cook very well.", es: "Ella ha aprendido a cocinar muy bien." },
  },
  dream: {
    past: { en: "I ___ about the beach last night.", es: "Soñé con la playa anoche." },
    participle: { en: "He has ___ of this trip for years.", es: "Él ha soñado con este viaje durante años." },
  },
  burn: {
    past: { en: "The toast ___ in the oven this morning.", es: "El pan tostado se quemó en el horno esta mañana." },
    participle: { en: "He has ___ the rice again.", es: "Él ha quemado el arroz otra vez." },
  },
  spell: {
    past: { en: "She ___ my name wrong yesterday.", es: "Ella deletreó mal mi nombre ayer." },
    participle: { en: "He has ___ every word correctly today.", es: "Él ha deletreado cada palabra correctamente hoy." },
  },
  smell: {
    past: { en: "The flowers ___ wonderful last night.", es: "Las flores olían delicioso anoche." },
    participle: { en: "I have ___ this perfume before.", es: "He olido este perfume antes." },
  },
  spill: {
    past: { en: "He ___ juice on his shirt this morning.", es: "Él derramó jugo en su camisa esta mañana." },
    participle: { en: "The milk has ___ onto the floor.", es: "La leche se ha derramado en el piso." },
  },
  spoil: {
    past: { en: "The rain ___ our picnic last Sunday.", es: "La lluvia arruinó nuestro pícnic el domingo pasado." },
    participle: { en: "The milk has ___ in this heat.", es: "La leche se ha echado a perder con este calor." },
  },
  lean: {
    past: { en: "He ___ against the wall yesterday afternoon.", es: "Él se apoyó contra la pared ayer por la tarde." },
    participle: { en: "She has ___ to the left in every photo.", es: "Ella se ha inclinado hacia la izquierda en todas las fotos." },
  },
  leap: {
    past: { en: "The dog ___ over the puddle yesterday.", es: "El perro brincó por encima del charco ayer." },
    participle: { en: "The cat has ___ onto the high shelf.", es: "El gato ha saltado al estante alto." },
  },
  deal: {
    past: { en: "She ___ with a difficult customer yesterday.", es: "Ella lidió con un cliente difícil ayer." },
    participle: { en: "He has ___ with this problem before.", es: "Él ha lidiado con este problema antes." },
  },
  kneel: {
    past: { en: "She ___ to pet the small dog yesterday.", es: "Ella se arrodilló para acariciar al perrito ayer." },
    participle: { en: "He has ___ on this hard floor before.", es: "Él se ha arrodillado en este piso duro antes." },
  },
  flee: {
    past: { en: "The birds ___ from the loud noise yesterday.", es: "Los pájaros huyeron del ruido fuerte ayer." },
    participle: { en: "The mouse has ___ into its little hole.", es: "El ratón ha huido a su pequeña madriguera." },
  },

  // Mundo three: las tres formas distintas.
  be: {
    past: { en: "I ___ very tired last night.", es: "Yo estaba muy cansado anoche.", answers: ["was"] },
    participle: { en: "We have ___ here since noon.", es: "Hemos estado aquí desde el mediodía." },
  },
  do: {
    past: { en: "She ___ her chores early yesterday.", es: "Ella hizo sus quehaceres temprano ayer." },
    participle: { en: "He has ___ his share of the work.", es: "Él ha hecho su parte del trabajo." },
  },
  go: {
    past: { en: "She ___ home early yesterday.", es: "Ella se fue temprano a casa ayer." },
    participle: { en: "They have ___ to the beach.", es: "Se han ido a la playa." },
  },
  see: {
    past: { en: "We ___ a beautiful sunset yesterday.", es: "Vimos un atardecer hermoso ayer." },
    participle: { en: "I have ___ that movie twice.", es: "He visto esa película dos veces." },
  },
  eat: {
    past: { en: "He ___ tacos for lunch yesterday.", es: "Él comió tacos ayer en la comida." },
    participle: { en: "She has ___ all the guacamole already.", es: "Ella ya se ha comido todo el guacamole." },
  },
  take: {
    past: { en: "I ___ the bus to work yesterday.", es: "Ayer tomé el autobús para ir al trabajo." },
    participle: { en: "She has ___ my keys by mistake.", es: "Ella se ha llevado mis llaves por error." },
  },
  know: {
    past: { en: "I ___ the answer during the game yesterday.", es: "Sabía la respuesta durante el juego de ayer." },
    participle: { en: "She has ___ my brother for years.", es: "Ella conoce a mi hermano desde hace años." },
  },
  grow: {
    past: { en: "The plant ___ a lot last month.", es: "La planta creció mucho el mes pasado." },
    participle: { en: "My hair has ___ a lot this year.", es: "Mi cabello ha crecido mucho este año." },
  },
  throw: {
    past: { en: "He ___ the ball to his dog yesterday.", es: "Él le lanzó la pelota a su perro ayer." },
    participle: { en: "She has ___ the ball into the basket.", es: "Ella ha lanzado la pelota a la canasta." },
  },
  blow: {
    past: { en: "The wind ___ hard all day yesterday.", es: "El viento sopló fuerte todo el día de ayer." },
    participle: { en: "She has ___ gently on her hot soup.", es: "Ella ha soplado suavemente sobre su sopa caliente." },
  },
  fly: {
    past: { en: "The bird ___ over my house yesterday.", es: "El pájaro voló sobre mi casa ayer." },
    participle: { en: "I have ___ to Mexico City twice.", es: "He volado a la Ciudad de México dos veces." },
  },
  draw: {
    past: { en: "She ___ a little house last night.", es: "Ella dibujó una casita anoche." },
    participle: { en: "He has ___ a map for the visitors.", es: "Él ha dibujado un mapa para los visitantes." },
  },
  sing: {
    past: { en: "We ___ our favorite song last night.", es: "Cantamos nuestra canción favorita anoche." },
    participle: { en: "She has ___ at three weddings this year.", es: "Ella ha cantado en tres bodas este año." },
  },
  ring: {
    past: { en: "The phone ___ twice this morning.", es: "El teléfono sonó dos veces esta mañana." },
    participle: { en: "The bell has ___ three times already.", es: "La campana ya ha sonado tres veces." },
  },
  drink: {
    past: { en: "He ___ a glass of water after lunch yesterday.", es: "Él bebió un vaso de agua después de comer ayer." },
    participle: { en: "She has ___ all her orange juice.", es: "Ella se ha bebido todo su jugo de naranja." },
  },
  begin: {
    past: { en: "The game ___ at eight last night.", es: "El partido empezó a las ocho anoche." },
    participle: { en: "It has ___ to rain again.", es: "Ha empezado a llover otra vez." },
  },
  swim: {
    past: { en: "I ___ in the lake last summer.", es: "Nadé en el lago el verano pasado." },
    participle: { en: "They have ___ here many times before.", es: "Han nadado aquí muchas veces antes." },
  },
  sink: {
    past: { en: "The stone ___ to the bottom yesterday.", es: "La piedra se hundió hasta el fondo ayer." },
    participle: { en: "The ship has ___ near the island.", es: "El barco se ha hundido cerca de la isla." },
  },
  write: {
    past: { en: "She ___ me a long message yesterday.", es: "Ella me escribió un mensaje largo ayer." },
    participle: { en: "I have ___ three emails this morning.", es: "He escrito tres correos esta mañana." },
  },
  drive: {
    past: { en: "He ___ to Monterrey last weekend.", es: "Él manejó a Monterrey el fin de semana pasado." },
    participle: { en: "She has ___ this route many times.", es: "Ella ha manejado por esta ruta muchas veces." },
  },
  ride: {
    past: { en: "I ___ my bike to the market yesterday.", es: "Ayer anduve en bicicleta hasta el mercado." },
    participle: { en: "She has ___ a horse twice before.", es: "Ella ha montado a caballo dos veces antes." },
  },
  rise: {
    past: { en: "The sun ___ at six this morning.", es: "El sol salió a las seis esta mañana." },
    participle: { en: "Prices have ___ a lot this year.", es: "Los precios han subido mucho este año." },
  },
  arise: {
    past: { en: "A small problem ___ during our trip yesterday.", es: "Surgió un pequeño problema durante nuestro viaje de ayer." },
    participle: { en: "Several questions have ___ since the meeting.", es: "Han surgido varias preguntas desde la reunión." },
  },
  stride: {
    past: { en: "He ___ across the room last night.", es: "Él cruzó la habitación a zancadas anoche." },
    participle: { en: "She has ___ through the tall grass before.", es: "Ella ha caminado a zancadas por el pasto alto antes." },
  },
  speak: {
    past: { en: "I ___ with my neighbor yesterday morning.", es: "Hablé con mi vecino ayer por la mañana." },
    participle: { en: "She has ___ to the manager already.", es: "Ella ya ha hablado con el gerente." },
  },
  break: {
    past: { en: "He ___ his favorite cup this morning.", es: "Él rompió su taza favorita esta mañana." },
    participle: { en: "She has ___ two plates this week.", es: "Ella ha roto dos platos esta semana." },
  },
  choose: {
    past: { en: "I ___ the blue shirt yesterday.", es: "Elegí la camisa azul ayer." },
    participle: { en: "They have ___ a name for their puppy.", es: "Han elegido un nombre para su cachorro." },
  },
  wake: {
    past: { en: "She ___ early last Sunday morning.", es: "Ella se despertó temprano el domingo pasado por la mañana." },
    participle: { en: "He has ___ his roommates with his music.", es: "Él ha despertado a sus compañeros de cuarto con su música." },
  },
  steal: {
    past: { en: "Someone ___ my bike last night.", es: "Alguien robó mi bicicleta anoche." },
    participle: { en: "The fox has ___ food from the campsite.", es: "El zorro ha robado comida del campamento." },
  },
  freeze: {
    past: { en: "The lake ___ during that cold night last winter.", es: "El lago se congeló durante aquella noche fría del invierno pasado." },
    participle: { en: "The water has ___ inside the pipes.", es: "El agua se ha congelado dentro de las tuberías." },
  },
  wear: {
    past: { en: "She ___ a red dress last Saturday.", es: "Ella llevó un vestido rojo el sábado pasado." },
    participle: { en: "He has ___ those shoes every day.", es: "Él ha usado esos zapatos todos los días." },
  },
  tear: {
    past: { en: "I ___ my shirt on a nail yesterday.", es: "Me rasgué la camisa con un clavo ayer." },
    participle: { en: "The paper was ___ into small pieces.", es: "El papel fue rasgado en pedazos pequeños." },
  },
  swear: {
    past: { en: "He ___ to tell the truth yesterday.", es: "Él juró decir la verdad ayer." },
    participle: { en: "She has ___ to keep the secret.", es: "Ella ha jurado guardar el secreto." },
  },
  bear: {
    past: { en: "He ___ the heat with patience yesterday.", es: "Él soportó el calor con paciencia ayer." },
    participle: { en: "She was ___ in Oaxaca.", es: "Ella nació en Oaxaca.", answers: ["born"] },
  },
  get: {
    past: { en: "I ___ a new job last month.", es: "Conseguí un trabajo nuevo el mes pasado." },
    participle: { en: "She has ___ three emails from him today.", es: "Ella ha recibido tres correos de él hoy." },
  },
  forget: {
    past: { en: "I ___ my umbrella at home yesterday.", es: "Olvidé mi paraguas en casa ayer." },
    participle: { en: "He has ___ his password again.", es: "Él ha olvidado su contraseña otra vez." },
  },
  "go out": {
    past: { en: "We ___ for dinner last Saturday.", es: "Salimos a cenar el sábado pasado." },
    participle: { en: "She has ___ with her friends tonight.", es: "Ella ha salido con sus amigos esta noche." },
  },
  "get up": {
    past: { en: "I ___ at six this morning.", es: "Me levanté a las seis esta mañana." },
    participle: { en: "The kids haven't ___ yet.", es: "Los niños todavía no se han levantado." },
  },
  "wake up": {
    past: { en: "He ___ very late last Sunday.", es: "Él se despertó muy tarde el domingo pasado." },
    participle: { en: "I have ___ early every day this week.", es: "Me he despertado temprano todos los días esta semana." },
  },
  "grow up": {
    past: { en: "She ___ in Puebla during the nineties.", es: "Ella creció en Puebla durante los años noventa." },
    participle: { en: "My cousins have ___ on a farm.", es: "Mis primos han crecido en una granja." },
  },
  "eat out": {
    past: { en: "They ___ at a small restaurant yesterday.", es: "Ayer comieron en un restaurante pequeño." },
    participle: { en: "We have ___ twice this week.", es: "Hemos comido fuera dos veces esta semana." },
  },
  give: {
    past: { en: "Carmen ___ me a gift yesterday.", es: "Carmen me dio un regalo ayer." },
    participle: { en: "She has ___ us some good advice.", es: "Ella nos ha dado buenos consejos." },
  },
  forgive: {
    past: { en: "I ___ him for his mistake yesterday.", es: "Lo perdoné por su error ayer." },
    participle: { en: "She has ___ her brother for everything.", es: "Ella ha perdonado a su hermano por todo." },
  },
  forbid: {
    past: { en: "They ___ phones during dinner last night.", es: "Prohibieron los teléfonos durante la cena de anoche." },
    participle: { en: "The guard has ___ entry to that room.", es: "El guardia ha prohibido la entrada a esa habitación." },
  },
  fall: {
    past: { en: "She ___ off her bike yesterday.", es: "Ella se cayó de la bicicleta ayer." },
    participle: { en: "The leaves have ___ from the trees.", es: "Las hojas han caído de los árboles." },
  },
  shake: {
    past: { en: "He ___ the juice before opening it yesterday.", es: "Él agitó el jugo antes de abrirlo ayer." },
    participle: { en: "She has ___ the blanket to remove the dust.", es: "Ella ha sacudido la cobija para quitarle el polvo." },
  },
  mistake: {
    past: { en: "I ___ him for his twin brother yesterday.", es: "Ayer lo confundí con su hermano gemelo." },
    participle: { en: "She has ___ my words again.", es: "Ella ha malinterpretado mis palabras otra vez." },
  },
  show: {
    past: { en: "He ___ me his new phone yesterday.", es: "Él me mostró su teléfono nuevo ayer." },
    participle: { en: "She has ___ us the way to the market.", es: "Ella nos ha mostrado el camino al mercado." },
  },
  sew: {
    past: { en: "Mom ___ a button on my shirt yesterday.", es: "Mamá le cosió un botón a mi camisa ayer." },
    participle: { en: "She has ___ this dress by hand.", es: "Ella ha cosido este vestido a mano." },
  },
  sow: {
    past: { en: "They ___ corn in the field last spring.", es: "Sembraron maíz en el campo la primavera pasada." },
    participle: { en: "The farmer has ___ beans in this row.", es: "El agricultor ha sembrado frijoles en este surco." },
  },
  shear: {
    past: { en: "He ___ the sheep on the farm yesterday.", es: "Él esquiló a la oveja en la granja ayer." },
    participle: { en: "The sheep was ___ early this morning.", es: "La oveja fue esquilada temprano esta mañana." },
  },
  swell: {
    past: { en: "My ankle ___ after the long walk yesterday.", es: "Mi tobillo se hinchó después de la caminata larga de ayer." },
    participle: { en: "His hand has ___ after the bee sting.", es: "Su mano se ha hinchado después de la picadura de abeja." },
  },
  beat: {
    past: { en: "Our team ___ the visitors last Saturday.", es: "Nuestro equipo venció a los visitantes el sábado pasado." },
    participle: { en: "She has ___ her brother at chess twice.", es: "Ella le ha ganado a su hermano en el ajedrez dos veces." },
  },
  hide: {
    past: { en: "He ___ the gift under the bed yesterday.", es: "Él escondió el regalo debajo de la cama ayer." },
    participle: { en: "She has ___ the keys in her drawer.", es: "Ella ha escondido las llaves en su cajón." },
  },
  bite: {
    past: { en: "The dog ___ my shoe yesterday morning.", es: "El perro mordió mi zapato ayer por la mañana." },
    participle: { en: "The apple was ___ by my little brother.", es: "La manzana fue mordida por mi hermanito." },
  },
  lie: {
    past: { en: "He ___ on the sofa after lunch yesterday.", es: "Él se acostó en el sofá después de comer ayer." },
    participle: { en: "She has ___ on the grass for an hour.", es: "Ella ha estado acostada sobre el pasto durante una hora." },
  },
  tread: {
    past: { en: "He ___ on a piece of gum yesterday.", es: "Él pisó un chicle ayer." },
    participle: { en: "The snow was ___ by many boots.", es: "La nieve fue pisoteada por muchas botas." },
  },
  awake: {
    past: { en: "She ___ before everyone else yesterday.", es: "Ella se despertó antes que todos los demás ayer." },
    participle: { en: "He has ___ with a headache this morning.", es: "Él se ha despertado con dolor de cabeza esta mañana." },
  },
  weave: {
    past: { en: "She ___ a small rug last winter.", es: "Ella tejió un tapete pequeño el invierno pasado." },
    participle: { en: "They have ___ these baskets from palm leaves.", es: "Han tejido estas canastas con hojas de palma." },
  },
  shrink: {
    past: { en: "My sweater ___ in the wash yesterday.", es: "Mi suéter se encogió al lavarlo ayer." },
    participle: { en: "These jeans have ___ after two washes.", es: "Estos jeans se han encogido después de dos lavadas." },
  },
  spring: {
    past: { en: "The cat ___ onto the counter just now.", es: "El gato saltó a la barra de la cocina hace un momento." },
    participle: { en: "Water has ___ from this rock for years.", es: "Ha brotado agua de esta roca durante años." },
  },
  stink: {
    past: { en: "The trash ___ really bad in the sun yesterday.", es: "La basura apestó muy feo al sol ayer." },
    participle: { en: "The fridge has ___ since the food spoiled.", es: "El refrigerador ha apestado desde que la comida se echó a perder." },
  },
  undergo: {
    past: { en: "She ___ a small operation last year.", es: "Ella se sometió a una operación pequeña el año pasado." },
    participle: { en: "The house has ___ many changes this year.", es: "La casa ha pasado por muchos cambios este año." },
  },
  undertake: {
    past: { en: "They ___ a big project last month.", es: "Emprendieron un proyecto grande el mes pasado." },
    participle: { en: "She has ___ a new challenge at work.", es: "Ella ha asumido un nuevo reto en el trabajo." },
  },
  withdraw: {
    past: { en: "He ___ some cash from the ATM yesterday.", es: "Él retiró algo de efectivo del cajero automático ayer." },
    participle: { en: "They have ___ their money from that bank.", es: "Han retirado su dinero de ese banco." },
  },
};
