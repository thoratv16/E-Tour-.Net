using EtourProj.DTO;
using EtourProj.Models;
using EtourProj.Repository;
using EtourProj.Security;

namespace EtourProj.Service
{
    public class AuthenticationService : IAuthenticationService
    {
        private readonly EtourDbContext _context;
        private readonly JwtUtil _jwtUtil;

        public AuthenticationService(EtourDbContext context, JwtUtil jwtUtil)
        {
            _context = context;
            _jwtUtil = jwtUtil;
        }

        public Authentication Register(SignupRequestDTO signupDTO)
        {
            var auth = new Authentication
            {
                Username = signupDTO.Username,
                CustFullName = signupDTO.CustFullName,
                Password = signupDTO.Password
            };

            _context.Authentications.Add(auth);
            _context.SaveChanges();

            return auth;
        }

        public string Login(LoginRequestDTO loginDTO)
        {
            var auth = _context.Authentications
                               .FirstOrDefault(a => a.Username == loginDTO.Username);

            if (auth != null && auth.Password == loginDTO.Password)
            {
                // Generate JWT token
                return _jwtUtil.GenerateToken(loginDTO.Username);
            }
            else
            {
                throw new UnauthorizedAccessException("Invalid username or password");
            }
        }
    }
}
