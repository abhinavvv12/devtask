import { useState } from "react";
import { useNavigate } from "react-router-dom";

import MobileContainer from "../components/MobileContainer";
import Input from "../components/Input";
import Button from "../components/Button";
import RadioButton from "../components/RadioButton";

import "../styles/SignupPage.css";

const SignupPage = () => {

  const navigate = useNavigate();

  const [agency, setAgency] = useState("yes");

  return (
    <MobileContainer>

      <div className="signup-page">

        <h1>
          Create your
          <br />
          PopX account
        </h1>

        <Input
          label="Full Name*"
          placeholder="Marry Doe"
        />

        <Input
          label="Phone number*"
          placeholder="Marry Doe"
        />

        <Input
          label="Email address*"
          placeholder="Marry Doe"
        />

        <Input
          type="password"
          label="Password*"
          placeholder="Marry Doe"
        />

        <Input
          label="Company name"
          placeholder="Marry Doe"
        />

        <div className="agency">

          <p>
            Are you an Agency?<span>*</span>
          </p>

          <div className="radio-group">

            <RadioButton
              label="Yes"
              name="agency"
              value="yes"
              checked={agency === "yes"}
              onChange={(e) => setAgency(e.target.value)}
            />

            <RadioButton
              label="No"
              name="agency"
              value="no"
              checked={agency === "no"}
              onChange={(e) => setAgency(e.target.value)}
            />

          </div>

        </div>

        <Button
          text="Create Account"
          className="signup-btn"
          onClick={() => navigate("/profile")}
        />

      </div>

    </MobileContainer>
  );

};

export default SignupPage;