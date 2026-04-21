import { useState, useEffect } from "react";

export default function App() {
  const initialVal = { userName: "", email: "", password: "" };

  const [inpChange, setInpChange] = useState(initialVal);
  const [inpError, setInpError] = useState({});
  const [isSubmit, setIsSubmit] = useState<boolean>(false);


  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setInpChange({ ...inpChange, [name]: value });
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setInpError(Validate(inpChange))
    setIsSubmit(true)
  }

  useEffect(() => {
    console.log(inpError)
    if (Object.keys(inpError).length === 0 && isSubmit) {
      console.log(inpChange)
    }
  }, [inpError])

  const Validate = (values) => {
    const errors = {};
    const regex = /^[^\s@]+@[^\s@]+\.[^s@]{2,}$/i;
    if (!values.userName) {
      errors.userName = "userName is required!";
    }
    if (!values.email) {
      errors.email = "email is required!";
    } /* else if (regex.test(values.email)) {
      errors.email = "this is not a valid email format!!"
    } */
    if (!values.password) {
      errors.password = "password is required!";
    } else if (values.password.length < 4) {
      errors.password = "password must be more than 4 character"
    } else if (values.password.length > 10) {
      errors.password = "password must not be more than 10 character"
    }
    return errors;

  }



  return (<div>
    {Object.keys(inpError).length === 0 && isSubmit ? (
      <div className="uiSucessMessage">Signed in sucessful</div>
    ):(
    <pre>{JSON.stringify(inpChange, undefined, 2)}</pre>
    )}
    <form onSubmit={handleSubmit}>
      <h2>login form</h2>
      <div>
        <label htmlFor="userName">UserName</label>
        <input type="text" name="userName" value={inpChange.userName} placeholder="name input" onChange={handleChange} />
      </div>
      <p>{inpError.userName}</p>

      <div>
        <label htmlFor="email">email</label>
        <input type="email" placeholder="email input" name="email" value={inpChange.email} onChange={handleChange} />
      </div>
      <p>{inpError.email}</p>

      <div>
        <label htmlFor="password">password</label>
        <input type="password" placeholder="password input" name="password" value={inpChange.password} onChange={handleChange} />
      </div>
      <p>{inpError.password}</p>

      <button>Submit</button>
    </form>
  </div>)
}