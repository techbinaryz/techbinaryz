/**
 * Re-export auth hooks from the API layer with consistent naming
 * This provides backward compatibility and a cleaner import path
 */

export {
  useLogin,
  useRegister,
  useSendOtp,
  useVerifyOtp,
  useLogout,
  useForgotPassword,
  useResetPassword,
  useChangePassword,
  useUpdateProfile,
  useRefreshToken,
  type LoginRequest,
  type RegisterRequest,
  type SendOtpRequest,
  type VerifyOtpRequest,
  type LoginResponse,
  type RegisterResponse,
  type SendOtpResponse,
  type VerifyOtpResponse,
} from '@/api/auth/auth.mutation';

export {
  useAuth,
  useAuthSession,
  useAuthProfile,
  useAuthCheck,
  authKeys,
  type AuthUser,
  type AuthSession,
} from '@/api/auth/auth.query';

// Alias for backward compatibility
export { useVerifyOtp as useLoginVerify } from '@/api/auth/auth.mutation';
