# Game Shelf

About My App

Application Name: Game Shelf

Description: Game Shelf is a website where I keep track of all the video games I own. I can add a game, look at my whole list, change a game's info if I messed it up, and delete games I don't want on there anymore. Everything gets saved in a database, so my list is still there when I refresh the page.

Additional Database Field: I added a `genre` column (TEXT) to the `items` table. So every game saves a title and a genre now.

Features:
- Add a game with a title and a genre (you can't leave either one empty)
- See all your saved games with their genres
- Edit a game's title and genre
- Delete a game

Where the Project Is: The project is inside the `WebAppFinal/WebAppFinal26-main` folder of this repo.

Netlify URL: https://app.netlify.com/projects/cisw-128/overview

Known Issues: The entirety of netlify I couldnt for the life of me get working and wasted an entire night trying to fix it, the deployed site loads, but adding games doesnt work, the live database never created the items table, and The netlify deploy log said no pending migrations and the SQL console was read only. Everything works locally still but I hit a brick wall, it is 6:38am at the time of writing.
