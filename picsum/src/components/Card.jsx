const Card = (props) => {
  const card = props.data;
  return (
    <>
      <div className="card w-[20%]">
        <img
          className="w-full aspect-square object-cover rounded-xl"
          loading="lazy"
          src={card.download_url}
          alt={card.author}
        />
        <h1>{card.author}</h1>
      </div>
    </>
  );
};

export default Card;
