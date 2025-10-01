CRA

function Saludo(name){
    return(
        <h1>Hola {name.nombre}</h1>
    )
}

function BtnEnviar(){
    return(
        <button >Enviar</button>
    )
}

function Imagen(){
    return( <img src="https://us.123rf.com/450wm/martialred/martialred1608/martialred160800018/61263271-cuenta-de-usuario-perfil-del-icono-del-c%C3%ADrculo-plana-para-aplicaciones-y-sitios-web.jpg" alt="Kori" width="8%"></img>
    )
    }

function Galeria(){
    return(
        <section>
            <h1>Empleado del mes</h1>
            <Imagen/>
            <Imagen/>
            <Imagen/>
        </section>
    )
}

function App(){
    return(
        <div>
            <h1>Bienvenido a mi primera aplicacion</h1>
            <Saludo nombre="Andres"/>
            <BtnEnviar/>
            <Galeria/>
        </div>
    )
}

ReactDOM.render(<App/>,document.getElementById("root"));