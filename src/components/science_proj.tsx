import '../components/comp.css'
function sci_pro(){
    const sci_proj = [
        {
        name : "Bio_code Repository",
        details : " Code repository for biological functions"
        }
    ]
    return(
        <>
            {sci_proj.forEach((pro) => {
                const card = document.createElement('div');

                const title = document.createElement("h2");
                title.textContent = pro.name

                const des = document.createElement("p");
                title.textContent = pro.details

                card.append(title,des)
            })
            };
        </>
    )
};

export default sci_pro;