Esercizio



Creiamo il nostro blog personale e giorno dopo giorno lo potremo arricchire con nuove funzionalità sulla base di quello che impareremo. 

Creiamo il progetto base con una rotta / che ritorna un testo semplice con scritto ”Server del mio blog”
Creiamo un array dove inserire una lista di almeno 5 post, per ognuno indicare titolo, contenuto, immagine e tags (tags è un array di stringhe)
Creiamo poi una rotta /bacheca che restituisca un oggetto json con la lista dei post.
Configuriamo gli asset statici sull’applicazione in modo che si possano visualizzare le immagini associate ad ogni post.
Testare su postman

## Usage

1. Install dependencies: `npm install`
2. Start the server: `npm start` or `npm run dev` for development with nodemon
3. The server runs on http://localhost:3000
4. Routes:
   - GET / : Returns "Server del mio blog"
   - GET /bacheca : Returns JSON array of posts
   - Static images: /images/post1.jpg etc.
5. Test with Postman or browser