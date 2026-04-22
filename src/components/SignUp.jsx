import React, { useState } from 'react'
import authService from '../appwrite/auth'
import { Link, useNavigate } from 'react-router-dom'
import { logout, login } from '../store/authSlice'
import Button from './Button'
import Logo from './Logo'
import Input from './Input'
import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'

const SignUp = () => {
    const [error, setError] = useState('')
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { register, handleSubmit, formState: { errors } } = useForm()

    const create = async (data) => {
        setError('')
        try {
            const account = await authService.createAccount(data)
            if (account) {
                const userData = await authService.getUser()
                if (userData) dispatch(login(userData));
                navigate('/')
            }
        } catch (error) {
            setError(error.message)
        }
    }

    return (
        <div className='w-full flex items-center justify-center'>
            <div className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`}>
                <div className='mb-2 flex justify-center'>
                    <span className='inline-block w-full max-w-25'>
                        <Logo width='100%' />
                    </span>
                </div>
                <h2 className='text-center text-2xl font-bold leading-tight'>Sign up to create acount</h2>
                <p className='mt-2 text-center text-base text-black/60'>
                    Already have an account?&nbsp;
                    <Link to='/login' className='font-medium text-primary transition-all duration-200 hover:underline'>
                        Sign In
                    </Link>
                </p>
                {error &&
                    <p className='text-red-600 mt-8 text-center'>{error}</p>
                }
                <form onSubmit={handleSubmit(create)} className='mt-8'>
                    <div className='space-y-5'>
                        <Input
                            label='Email'
                            placeholder='Enter your email'
                            type='email'
                            {...register('email',
                                {
                                    required: 'Email is required*',
                                    pattern: {
                                        value: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
                                        message: 'Invalid Format'
                                    }
                                })}
                        />
                        {errors.email && <p className='text-red-500 text-[14px]'>{errors.email.message}</p>}
                        <Input
                            label='Password'
                            type='password'
                            placeholder='Enter your password'
                            {...register('password', {
                                required: 'Password is required*',
                                pattern: {
                                    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                                    message: 'Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character'
                                }
                            })}
                        />
                        {errors.password && <p className='text-red-500 text-[14px]'>{errors.password.message}</p>}
                        <Input
                            label="Your Name : "
                            placeholder="Enter your name"
                            {...register("name", {
                                required: "Enter your Name please",
                                minLength: {
                                    value: 3,
                                    message: "Name must be at least 3 characters long"
                                },
                                pattern: {
                                    value: /^[A-Za-z\s]+$/,
                                    message: "Name can only contain letters"
                                }
                            })}
                        />


                        <Button type='submit' className='w-full'>
                            Create Account
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default SignUp