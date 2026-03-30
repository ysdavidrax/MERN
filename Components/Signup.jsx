import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {

    const [name, setName] = useState("");
    const [contactno, setContactno] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [cpassword, setCpassword] = useState("");

    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();

        // password match check
        if (password !== cpassword) {
            alert("Passwords do not match");
            return;
        }

        const res = await axios.post("http://localhost:8000/api/signup", {
            name,
            contactno,
            email,
            password
        });

        if (res.data.message === "User registered") {
            alert("Signup Success");
            navigate("/login");
        } else {
            alert(res.data.message);
        }
    };

    return (
        <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">

            <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                <h2 className="mt-10 text-center text-2xl font-bold text-gray-900">
                    Sign Up to Hire-Wakeel
                </h2>
            </div>

            <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">

                <form onSubmit={handleSignup} className="space-y-6">
                    <div>
                        <label for="name" class="block text-sm/6 font-medium text-gray-900">Name</label>
                        <div class="mt-2">
                            <input id="name" type="name" name="name" required autocomplete="name" onChange={(e) => setName(e.target.value)} class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" />
                        </div>
                    </div>

                    <div>
                        <label for="contactno" class="block text-sm/6 font-medium text-gray-900">Contact Number</label>
                        <div class="mt-2">
                            <input id="contactno" type="contactno" name="contactno" required autocomplete="contactno" onChange={(e) => setContactno(e.target.value)} class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" />
                        </div>
                    </div>
                    <div>
                        <label for="email" class="block text-sm/6 font-medium text-gray-900">Email address</label>
                        <div class="mt-2">
                            <input id="email" type="email" name="email" required autocomplete="email" onChange={(e) => setEmail(e.target.value)} class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" />
                        </div>
                    </div>

                    <div>
                        <label for="password" class="block text-sm/6 font-medium text-gray-900">password</label>
                        <div class="mt-2">
                            <input id="password" type="password" name="password" required autocomplete="password" onChange={(e) => setPassword(e.target.value)} class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" />
                        </div>
                    </div>

                    <div>
                        <label for="cpassword" class="block text-sm/6 font-medium text-gray-900"> Confirm password</label>
                        <div class="mt-2">
                            <input id="cpassword" type="cpassword" name="cpassword" required autocomplete="cpassword" onChange={(e) => setCpassword(e.target.value)} class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" />
                        </div>
                    </div>
                    <div>
                        <button type="submit" class="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">Register</button>
                    </div>

                </form>

                <p className="mt-4 text-center">
                    Already member?
                    <Link to="/login" className="text-indigo-600"> Login</Link>
                </p>

            </div>
        </div>
    );
}