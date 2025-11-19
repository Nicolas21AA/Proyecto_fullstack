page.jsx -> listas de las tareas
Add/page.jsx -> Formulario para agregar tareas

layout -> Narvar+estilos globales, footer, etc..


- Interface Task {...}->Declara la forma exacta de los objetos que vienen desde el backend
- useState<Task[]>([])-> Indica que el estado es un arreglo de tareas Task[], no es un arreglo vacio
- axios.get<Task[]>() ->le dice a Axios: "Esta peticion devuelve una array de Task"
- t.description       -> Ahora VS code sabe que t es un Task, reconoce el titulo, descripcion etc.