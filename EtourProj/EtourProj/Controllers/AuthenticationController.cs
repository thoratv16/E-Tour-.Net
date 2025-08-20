using EtourProj.DTO;
using EtourProj.Models;
using EtourProj.Service;
using Microsoft.AspNetCore.Mvc;

namespace EtourProj.Controllers
{
    [Route("api/auth")]
    [ApiController]
    public class AuthenticationController : ControllerBase
    {
        private readonly IAuthenticationService _authService;

        public AuthenticationController(IAuthenticationService authService)
        {
            _authService = authService;
        }

        [HttpPost("signup")]
        public ActionResult<Authentication> Register([FromBody] SignupRequestDTO signupDTO)
        {
            var savedAuth = _authService.Register(signupDTO);
            return Ok(savedAuth);
        }

        [HttpPost("login")]
        public ActionResult<string> Login([FromBody] LoginRequestDTO loginDTO)
        {
          
             try
            {
                var token = _authService.Login(loginDTO);
                return Ok(new { token });
            }
            catch (UnauthorizedAccessException)
            {
                return Unauthorized("Invalid credentials");
            }
        }
    }
}
