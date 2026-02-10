import './Banner.css';

export const Card = ({subtitle, title, button, cancelButton, image}) => {
if (cancelButton) return (
        <div className='card'>
            {image && <img src={image} alt={title} />}
            <div className="card-content">
                <title>{title}</title>
                <p>{subtitle}</p>
                <button>{button}</button>
                <button>{cancelButton}</button>
            </div>
        </div>
    )
    else return(<div className='card'>
        {image && <img src={image} alt={title} />}
        <div className="card-content">
            <title>{title}</title>
            <p>{subtitle}</p>
            <button>{button}</button>
        </div>
        </div>)
}
