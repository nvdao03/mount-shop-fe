import { PATH } from '../../../constants/path'
import Logo from '../../../assets/images/logo.png'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import InputAuth from '../../../components/InputAuth'
import { useForm } from 'react-hook-form'
import { useMutation } from '@tanstack/react-query'
import { authApi } from '../../../apis/shared/auth.api'
import { schemaResetPassword } from '../../../validation/auth'
import Loading from '../../../components/Loading'
import { yupResolver } from '@hookform/resolvers/yup'
import { toast } from 'react-toastify'
import { useTranslation } from 'react-i18next'
import { saveLanguage } from '../../../utils/auth'

export default function ResetPassword() {
  const navigate = useNavigate()
  const location = useLocation()
  const forgot_password_token = location.state.forgot_password_token
  const { t, i18n } = useTranslation('reset_password')
  const currentLanguage = i18n.language as 'vi' | 'en'

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schemaResetPassword)
  })

  // --- Reset Password Mutation --- //
  const resetPasswordMutation = useMutation({
    mutationFn: (body: { password: string; confirm_password: string; forgot_password_token: string }) =>
      authApi.resetPassword(body),
    onSuccess: () => {
      toast.success(t('password_change_success'))
      navigate(PATH.LOGIN)
    }
  })

  // --- Handle Submit Reset Password --- //
  const handleSubmitResetPassword = handleSubmit((data: { password: string; confirm_password: string }) => {
    resetPasswordMutation.mutate({
      ...data,
      forgot_password_token
    })
  })

  // --- Handle Change Language --- //
  const handleChangeLanguage = (language: 'vi' | 'en') => {
    i18n.changeLanguage(language)
    saveLanguage(language)
  }

  return (
    <>
      <header className='fixed top-0 left-0 right-0 z-50 w-full border-b border-solid border-gray-300 bg-white'>
        <div className='max-w-7xl flex items-center gap-x-4 mx-auto px-4 py-5'>
          <Link to={PATH.HOME} className='flex-shrink-0 text-xl font-bold text-indigo-600'>
            <img src={Logo} alt='logo' />
          </Link>
          {/* Language */}
          <div className='border border-solid border-gray-300 rounded-lg ml-auto'>
            <div className='relative w-full group py-2 px-4'>
              <button className='flex items-center gap-2'>
                {currentLanguage === 'vi' ? 'VN' : 'EN'}
                <svg
                  data-v-40569962
                  xmlns='http://www.w3.org/2000/svg'
                  className='w-4 h-4'
                  fill='none'
                  viewBox='0 0 24 24'
                  stroke='currentColor'
                >
                  <path
                    data-v-40569962
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M19 9l-7 7-7-7'
                  />
                </svg>
              </button>
              <div className='hidden group-hover:block absolute min-w-[190px] top-8 -right-[2px] bg-white border border-solid border-gray-300 rounded-lg z-10'>
                <button
                  onClick={() => handleChangeLanguage('vi')}
                  className='flex w-full px-4 gap-4 py-5 rounded-tl-lg rounded-tr-lg font-medium hover:bg-gray-100 cursor-pointer hover:text-primary'
                >
                  <span>VN</span>
                  <span>Tiếng Việt</span>
                </button>
                <button
                  onClick={() => handleChangeLanguage('en')}
                  className='flex w-full px-4 gap-4 py-5 rounded-bl-lg rounded-br-lg font-medium hover:bg-gray-100 cursor-pointer hover:text-primary'
                >
                  <span>EN</span>
                  <span>English</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>
      <div className='mt-[68px] h-[calc(100vh-68px)]'>
        <div className='h-full flex justify-center items-center flex-col -mt-[20px] md:-mt-[50px]'>
          <div className='text-center w-full sm:w-[350px] px-4'>
            <h1 className='text-[18px] mt-4 font-semibold'>{t('title')}</h1>
            <form className='flex flex-col mt-4 gap-4' onSubmit={handleSubmitResetPassword}>
              <InputAuth
                label={t('password')}
                classNameLabel='block text-sm mb-1'
                classNameError='mt-2 flex items-center gap-1'
                classNameErrorMessage='text-red-500 text-[13px]'
                classNameInput='text-[15px] w-full h-full border border-solid border-[#B3B3B3] placeholder:text-[#666] placeholder:text-sm rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none'
                register={register}
                errorMessage={
                  errors?.password?.message
                    ? t(Array.isArray(errors.password.message) ? errors.password.message[0] : errors.password.message)
                    : ''
                }
                type='text'
                name='password'
                errors={errors.password}
                placeholder={t('placeholder_enter_password')}
              />
              <InputAuth
                label={t('confirm_password')}
                classNameLabel='block text-sm mb-1'
                classNameError='mt-2 flex items-center gap-1'
                classNameErrorMessage='text-red-500 text-[13px]'
                classNameInput='text-[15px] w-full h-full border border-solid border-[#B3B3B3] placeholder:text-[#666] placeholder:text-sm rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none'
                register={register}
                errorMessage={
                  errors?.confirm_password?.message
                    ? t(
                        Array.isArray(errors?.confirm_password.message)
                          ? errors?.confirm_password.message[0]
                          : errors?.confirm_password.message
                      )
                    : ''
                }
                type='text'
                name='confirm_password'
                errors={errors.confirm_password}
                placeholder={t('placeholder_enter_confirm_password')}
              />
              <div className=''>
                <button
                  type='submit'
                  className='w-full py-[13px] px-4 bg-primary text-white rounded-[5px] mt-[10px] text-[14px] font-semibold'
                >
                  {resetPasswordMutation.isLoading ? (
                    <div className='w-full flex items-center justify-center'>
                      <Loading className='w-6 h-6 fill-white' />
                    </div>
                  ) : (
                    <span>{t('submit')}</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
        <div className='fixed left-0 bottom-0 right-0 w-full text-[15px] border-t border-solid border-gray-200'>
          <div className='max-w-7xl mx-auto px-4 flex flex-col gap-3 font-semibold sm:font-normal sm:flex-row sm:items-center justify-between py-5'>
            <p>{t('copyright')}</p>
            <div className='flex gap-6'>
              <Link to={''} className='hover:underline'>
                {t('privacy_policy')}
              </Link>
              <Link to={''} className='hover:underline'>
                {t('privacy')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
