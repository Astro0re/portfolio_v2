import '../components/comp.css'
const soft_proj = [
    {
        sft_title : "Client Relation Feature",
        description : " ",
        link : " "
    }
]

function software_pro(){
    return(
        <>
            {
                soft_proj.forEach((sft) => {
                    const card = document.createElement("div");

                    const title = document.createElement("h2");
                    title.textContent = sft.sft_title;

                    const des = document.createElement("p");
                    des.textContent = sft.description;

                    const link = document.createElement("a");
                    link.textContent = "View App";
                    link.href = sft.link;

                    card.append(title,des,link)
                })
            };
        </>
    )
};

export default software_pro