const Pizza = ({name, ingredients, imageLocation, price, soldOut}) => {
    /*if(soldOut)
        return null;*/
    return (
        <li className={`pizza ${soldOut ? 'sold-out' : ''}`}>
            <img src={imageLocation} alt={name} />
            <div>
                <h3>{name}</h3>
                <p>{ingredients}</p>

                {/*{soldOut ? (
                    <span>SOLD OUT</span>
                ): (
                    <span>US${price}</span>
                )}*/}

                <span>{soldOut ? "SOLD OUT" : "US$" + price}</span>
            </div>
        </li>
    )
}

export default Pizza