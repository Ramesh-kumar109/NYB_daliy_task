
import React, { useRef } from 'react';

function Uncontrolled_Components() {
    const nameRef = useRef(null);
    const emailRef = useRef(null);
    const passwordRef = useRef(null);
    const courseRef= useRef(null);

    const Handle = (e) => {
        e.preventDefault();

        console.log("Name:", nameRef.current.value);
        console.log("Email:", emailRef.current.value);
        console.log("Password:", passwordRef.current.value);
        console.log("course",courseRef.current.value);

    };

    return (
        <div>
            <h2>Uncontrolled Components</h2>

           

            <form onSubmit={Handle}>

                <input
                    type="text"
                    placeholder="Enter your name"
                    name="name"
                    ref={nameRef}
                />
                <br /><br />

                <input
                    type="email"
                    placeholder="Enter your email"
                    name="email"
                    ref={emailRef}
                />
                <br /><br />

                <input
                    type="password"
                    placeholder="Enter your password"
                    name="password"
                    ref={passwordRef}
                />
                    <br /> <br />
                <input
                    type="text"
                    placeholder="Enter your course"
                    name="course"
                    ref={courseRef}
                />

                <button type="submit">Click me</button>

            </form>
        </div>
    );
}

export default Uncontrolled_Components;
