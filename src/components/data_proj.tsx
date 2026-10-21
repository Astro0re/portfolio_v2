import '../components/comp.css'

import MpIMG from '../assets/proj_img/M_pox.jpeg'

import HdIMG from '../assets/proj_img/Heart_D.jpeg'

const data_projects = [

        {Project : 'MPOX Analysis' ,
        img : {MpIMG},
        Description : 'Analysis on ',
        Tools : 'R'}
        ,
        {Project : 'Heart Attack Analysis' , 
        img : {}, 
        Description : 'Analysis on',
        Tools : 'Python'
        },
        {Project : 'Heart Diseases Analysis' , 
        img : {HdIMG},
        Description : 'Analysis on',
        Tools : 'SQL'
        }
];

function data_pro(){
    return(
        <>
            {
                data_projects.forEach(element => {
                    const card = document.createElement('div');

                    const title = document.createElement("h2");
                    title.textContent = element.Project;

                    const image = document.createElement("img");
                    image.alt = "Repository Image";

                    const des = document.createElement("p");
                    des.textContent = element.Description;

                    const tool = document.createElement("button");
                    tool.textContent = element.Tools;

                    card.append(title,image,des,tool);
                })
                };
        </>
    )
};

export default data_pro;