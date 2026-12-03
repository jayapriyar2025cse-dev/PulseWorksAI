
import { useEffect, useState } from "react";
import axios from "axios";
import SpotlightCard from "./SpotlightCard";
import Header from "./Header";

function Users() {
    const [user, setUser] = useState([]);

    useEffect(() => {
        axios.get("https://dummyjson.com/users?limit=20")
            .then((data) => {
                setUser(data.data.users);
            })
            .catch((err) => {
                console.log(err);
            });
    }, []);

    return (
        <>
            <Header />
            <h1>Users</h1>

            <div className="users-container">
                {user.map((e) => (
                    <SpotlightCard
                        key={e.id}
                        theme="dark"
                        spotlightColor="#ffffff"
                        intensity={0.15}
                        spotlightSize={240}
                        softness={0.7}
                        shape="circle"
                        borderGlow={0.6}
                        proximity={80}
                        smoothing={0.3}
                        grain={0}
                        ambient={false}
                        flare
                    >
                        <div className="user-profile">
                            <img src={e.image} alt={e.firstName} />

                            <div>
                                <h2>{e.firstName} {e.lastName}</h2>
                                <p>{e.company.title}</p>
                            </div>
                        </div>

                        <div className="tags">
                            <span>{e.company.department}</span>
                            <span>{e.role}</span>
                        </div>

                        <div className="details">
                            <div>
                                <h3>{e.age}</h3>
                                <p>Age</p>
                            </div>

                            <div>
                                <h3>{e.address.city}</h3>
                                <p>Location</p>
                            </div>

                            <div>
                                <h3>{e.company.department}</h3>
                                <p>Department</p>
                            </div>
                        </div>

                        <div className="contact-info">
                            <p>{e.email}</p>
                            <p>{e.phone}</p>
                        </div>

                        <button>Get in touch</button>
                    </SpotlightCard>
                ))}
            </div>
        </>
    );
}

export default Users;
