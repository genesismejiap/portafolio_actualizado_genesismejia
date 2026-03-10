import indexpageData from "./pages/indexpage.js";


const getData = (page) =>{
    console.log(`Cargando la data de la pagina ${page}`);
    switch(page){
        case "/index.html":
            return indexpageData;
    }
    return{};
}

export default getData;
