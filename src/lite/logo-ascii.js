// The club logo as text, for the text-mode site. It is generated from src/assets/logo.svg, not
// drawn by hand: render the SVG to 480x480 px on white, crop it to the artwork, shrink it to
// 32 columns (rows are halved because a terminal cell is about twice as tall as it is wide),
// and give each cell the nearest of three colors: dark (#333) is "#", amber (#feb101) is "o"
// and white is a space. If the logo changes, this has to be generated again by hand.
export default `
           ooooo
       ooooooooo       oo
     ooooooooooo        oooo
   ooooooooooooo       ###ooo
  oooooooooooooo   ooo####ooo
 ###oooooooooooo    oooooooo
######oooooooooo      oooo
######oooooooooo
                #####
                #########
                ###########
                #############
                ##############
                ###############
                ################
                ################
                ################
                ################
                 ###############
                  ##############
                   #############
                    ############
                       #########
                          ######
`.slice(1);
