// The club logo as text, for the text-mode site. It is generated from src/assets/logo.webp, not
// drawn by hand: crop the picture to the artwork, shrink it to 44 columns x 17 rows (a terminal
// cell is about twice as tall as it is wide), and give each cell the nearest of four colors:
// background and white belly are a space, the gray body and the outline are "#", the yellow beak
// is "o" and the red branch is "=". If the logo changes, this has to be generated again by hand.
export default `
                  #########
               oooo### #######
             oooooooo  ## ######
            #ooooooooooo  ########
           ##ooooooooooo   ########
           ##oooooooooo     #########
           ##oooooooo        #########
              ######        ###########
           ===#########################
  #=======  ===######################
       ==========##################==
                   ==========##========
                         #######    =====
                         ########    #====#
                         #########   #=====
                         ##########   =====#
                          #########    ====#
`.slice(1);
