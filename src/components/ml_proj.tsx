import '../components/comp.css'

const models = [
    {
        mdl_name : "Embryo/Balstocyst Grading Model",
        function : " ",
        link : " "
    },
    {
        mdl_name : "Lung Cancer/Disease Model",
        function : " ",
        link : " "
    },
    {
        mdl_name : "Heart Attack Model",
        function : " ",
        link : " "
    }
]

function ml_pro(){
    return(
        <>
            {
                models.forEach((mdl) => {
                    const card = document.createElement("div");

                    const title = document.createElement("h2");
                    title.textContent = mdl.mdl_name;

                    const des = document.createElement("p");
                    des.textContent = mdl.function;

                    const link = document.createElement("a");
                    link.textContent = "Test Model";
                    link.href = mdl.link;

                    card.append(title,des,link)
                })
            }
        </>
    )
};

export default ml_pro;