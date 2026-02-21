import './Card.css'

function Card(props: {
    color?: string , titulo: string, children: React.ReactNode 
}) {

    const cardStyle = {
        backgroundColor: props.color || '#F00',
        borderColor: props.color || '#F00',
    }
    
    return <div className="card" style={cardStyle}>
        <div className="title">
            {props.titulo}
        </div>

        <div className="content">
            {props.children}
        </div>
    </div>
}

export default Card