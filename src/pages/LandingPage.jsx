import { useNavigate } from "react-router-dom";

import MobileContainer from "../components/MobileContainer";
import Button from "../components/Button";

import "../styles/LandingPage.css";

const LandingPage = () => {

    const navigate = useNavigate();

    return (

        <MobileContainer>

            <div className="landing">

                <div className="landing-bottom">

                    <h1>Welcome to PopX</h1>

                    <p>
                        Lorem ipsum dolor sit amet,
                        <br />
                        consectetur adipiscing elit.
                    </p>

                    <Button
                        text="Create Account"
                        className="create-btn"
                        onClick={() => navigate("/signup")}
                    />

                    <Button
                        text="Already Registered? Login"
                        className="login-btn"
                        onClick={() => navigate("/login")}
                    />

                </div>

            </div>

        </MobileContainer>

    );

}

export default LandingPage;