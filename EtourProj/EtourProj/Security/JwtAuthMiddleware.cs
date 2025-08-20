using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Logging;
using System.Linq;
using System.Threading.Tasks;
using System.Security.Claims;
using Microsoft.AspNetCore.Authentication;

namespace EtourProj.Security
{
    public class JwtAuthMiddleware
    {
        private readonly RequestDelegate _next;
        private readonly JwtUtil _jwtUtil;
        private readonly ILogger<JwtAuthMiddleware> _logger;

        public JwtAuthMiddleware(RequestDelegate next, JwtUtil jwtUtil, ILogger<JwtAuthMiddleware> logger)
        {
            _next = next;
            _jwtUtil = jwtUtil;
            _logger = logger;
        }

        public async Task Invoke(HttpContext context)
        {
            var authHeader = context.Request.Headers["Authorization"].FirstOrDefault();
            if (authHeader != null && authHeader.StartsWith("Bearer "))
            {
                var token = authHeader.Substring(7);
                try
                {
                    var username = _jwtUtil.ExtractUsername(token);

                    var claims = new[] { new Claim(ClaimTypes.Name, username) };
                    var identity = new ClaimsIdentity(claims, "jwt");
                    context.User = new ClaimsPrincipal(identity);
                }
                catch (Exception ex)
                {
                    _logger.LogWarning("Invalid JWT token: {Message}", ex.Message);
                }
            }

            await _next(context);
        }
    }
}
