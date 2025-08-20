using EtourProj.DTO;
using EtourProj.Models;

namespace EtourProj.Service
{
    public interface IAuthenticationService
    {
        Authentication Register(SignupRequestDTO signupDTO);
        string Login(LoginRequestDTO loginDTO);
    }
}
