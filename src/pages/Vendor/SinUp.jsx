import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const VendorRegister = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        companyName: '',
        category: '',
        city: '',
        state: '',
        pincode: '',
        panNumber: '',
        gstNumber: '',
        password: '',
        confirmPassword: '',
        address1: '',
        address2: '',
        profilePic: null,
        termsAccepted: false,
    });

    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        const { name, value, type, checked, files } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : type === 'file' ? files[0] : value,
        }));
    };

    const isValid =
        Object.entries(formData).every(
            ([key, val]) =>
                (typeof val === 'boolean' && key === 'termsAccepted') ||
                (key === 'profilePic' ? val instanceof File : val !== '')
        ) && formData.termsAccepted;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!isValid) return alert('Please fill all fields and accept terms.');
        console.log(formData);
        // Handle form submission here
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-3xl bg-white shadow rounded-lg p-8 grid grid-cols-1 md:grid-cols-2 gap-4"
            >
                <h2 className="text-xl font-bold col-span-2 text-center">Vendor Registration</h2>

                <div>
                    <label className="block mb-1 text-sm font-semibold">Full Name</label>
                    <input type="text" name="fullName" value={formData.fullName} onChange={handleChange}
                        className={`w-full border ${!formData.fullName && 'border-red-500'} p-2 rounded`} />
                </div>

                <div>
                    <label className="block mb-1 text-sm font-semibold">Profile Picture</label>
                    <input
                        type="file"
                        name="profilePic"
                        accept="image/*"
                        onChange={handleChange}
                        className={`w-full border ${!formData.profilePic && 'border-red-500'} p-2 rounded`}
                    />
                </div>

                <div>
                    <label className="block mb-1 text-sm font-semibold">Email</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange}
                        className={`w-full border ${!formData.email && 'border-red-500'} p-2 rounded`} />
                </div>

                <div>
                    <label className="block mb-1 text-sm font-semibold">Phone</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange}
                        className={`w-full border ${!formData.phone && 'border-red-500'} p-2 rounded`} />
                </div>

                <div>
                    <label className="block mb-1 text-sm font-semibold">Company Name</label>
                    <input type="text" name="companyName" value={formData.companyName} onChange={handleChange}
                        className={`w-full border ${!formData.companyName && 'border-red-500'} p-2 rounded`} />
                </div>

                <div>
                    <label className="block mb-1 text-sm font-semibold">Select Category</label>
                    <select name="category" value={formData.category} onChange={handleChange}
                        className={`w-full border ${!formData.category && 'border-red-500'} p-2 rounded`}>
                        <option value="">Select Category</option>
                        <option value="photographer">Photographer</option>
                        <option value="makeup">Makeup Artist</option>
                        <option value="banquet">Banquet Hall</option>
                    </select>
                </div>

                <div>
                    <label className="block mb-1 text-sm font-semibold">City</label>
                    <input type="text" name="city" value={formData.city} onChange={handleChange}
                        className={`w-full border ${!formData.city && 'border-red-500'} p-2 rounded`} />
                </div>

                <div>
                    <label className="block mb-1 text-sm font-semibold">State</label>
                    <select name="state" value={formData.state} onChange={handleChange}
                        className={`w-full border ${!formData.state && 'border-red-500'} p-2 rounded`}>
                        <option value="">Select State</option>
                        <option value="UP">Uttar Pradesh</option>
                        <option value="DL">Delhi</option>
                        <option value="HR">Haryana</option>
                    </select>
                </div>

                <div>
                    <label className="block mb-1 text-sm font-semibold">Pincode</label>
                    <input type="text" name="pincode" value={formData.pincode} onChange={handleChange}
                        className={`w-full border ${!formData.pincode && 'border-red-500'} p-2 rounded`} />
                </div>

                <div>
                    <label className="block mb-1 text-sm font-semibold">PAN Number</label>
                    <input type="text" name="panNumber" value={formData.panNumber} onChange={handleChange}
                        className={`w-full border ${!formData.panNumber && 'border-red-500'} p-2 rounded`} />
                </div>

                <div>
                    <label className="block mb-1 text-sm font-semibold">GST Number</label>
                    <input type="text" name="gstNumber" value={formData.gstNumber} onChange={handleChange}
                        className={`w-full border ${!formData.gstNumber && 'border-red-500'} p-2 rounded`} />
                </div>

                <div className="relative">
                    <label className="block mb-1 text-sm font-semibold">Password</label>
                    <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        className={`w-full border ${!formData.password && 'border-red-500'} p-2 rounded`}
                    />
                    <span
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-8 cursor-pointer text-gray-500"
                    >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </span>
                </div>

                <div>
                    <label className="block mb-1 text-sm font-semibold">Confirm Password</label>
                    <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange}
                        className={`w-full border ${!formData.confirmPassword && 'border-red-500'} p-2 rounded`} />
                </div>

                <div className="col-span-2">
                    <label className="block mb-1 text-sm font-semibold">Address Line 1</label>
                    <input type="text" name="address1" value={formData.address1} onChange={handleChange}
                        className={`w-full border ${!formData.address1 && 'border-red-500'} p-2 rounded`} />
                </div>

                <div className="col-span-2">
                    <label className="block mb-1 text-sm font-semibold">Address Line 2</label>
                    <input type="text" name="address2" value={formData.address2} onChange={handleChange}
                        className="w-full border p-2 rounded" />
                </div>

                <div className="col-span-2 flex items-start gap-2">
                    <input type="checkbox" name="termsAccepted" checked={formData.termsAccepted} onChange={handleChange}
                        className={`mt-1 ${!formData.termsAccepted && 'border-red-500'}`} />
                    <label className="text-sm">I accept the terms and conditions</label>
                </div>

                <div className="col-span-2">
                    <button
                        type="submit"
                        className="w-full bg-indigo-600 text-white p-2 rounded disabled:opacity-50"
                        disabled={!isValid}
                    >
                        Register
                    </button>
                </div>
            </form>
        </div>
    );
};

export default VendorRegister;
