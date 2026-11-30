import { useState } from "react";

interface RestaurantProps {
  title: string;
  adress: string;
  rait: number;
  kitchenType: string;
  image: string;
}

export default function Restaurant({
  title,
  adress,
  rait,
  kitchenType,
  image,
}: RestaurantProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(title);
  const [locate, setLocate] = useState(adress);
  const [raiting, setRaiting] = useState(rait);
  const [kitchen, setKitchen] = useState(kitchenType);

  return (
    <>
      {!isEditing ? (
        <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
          <img src={image} alt="Restaurant image" style={{ width: 200 }} />
          <div>
            <h2>{name}</h2>
            <p>Adress: {locate}</p>
            <p>Raiting: {raiting}</p>
            <p>Kitchen: {kitchen}</p>
            <button
              onClick={() => {
                setIsEditing(isEditing ? false : true);
              }}
            >
              Edit
            </button>
          </div>
        </div>
      ) : (
        <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
          <img src={image} alt="locate" style={{ width: 200 }} />
          <div style={{ display: "block" }}>
            <form action="">
              <div>
                <label>Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                  }}
                />
              </div>
              <div>
                <label>Adress</label>
                <input
                  type="text"
                  value={locate}
                  onChange={(e) => {
                    setLocate(e.target.value);
                  }}
                />
              </div>
              <div>
                <label>Raiting</label>
                <input
                  type="number"
                  value={raiting}
                  onChange={(e) => {
                    e.target.valueAsNumber <= 5
                      ? e.target.valueAsNumber < 0
                        ? setRaiting(0)
                        : setRaiting(e.target.valueAsNumber)
                      : setRaiting(5);
                  }}
                />
              </div>
              <div>
                <label>Kitchen</label>
                <input
                  type="text"
                  value={kitchen}
                  onChange={(e) => {
                    setKitchen(e.target.value);
                  }}
                />
              </div>
            </form>
            <button
              onClick={() => {
                setIsEditing(false);
              }}
            >
              Save
            </button>
          </div>
        </div>
      )}
    </>
  );
}
