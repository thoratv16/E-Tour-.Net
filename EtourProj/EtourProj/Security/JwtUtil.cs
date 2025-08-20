using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace EtourProj.Security
{
    public class JwtUtil
    {
        private const string SECRET_KEY = "mysecretkeymysecretkeymysecretkey123"; // Must match your Java key
        private const int EXPIRATION_HOURS = 24;

        private readonly byte[] _keyBytes;

        public JwtUtil()
        {
            _keyBytes = Encoding.UTF8.GetBytes(SECRET_KEY);
        }

        public string GenerateToken(string username)
        {
            var tokenHandler = new JwtSecurityTokenHandler();
            var key = new SymmetricSecurityKey(_keyBytes);

            var tokenDescriptor = new SecurityTokenDescriptor
            {
                Subject = new ClaimsIdentity(new[]
                {
                    new Claim(ClaimTypes.Name, username)
                }),
                Expires = DateTime.UtcNow.AddHours(EXPIRATION_HOURS),
                Issuer = "etour-api",
                SigningCredentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256Signature)
            };

            var token = tokenHandler.CreateToken(tokenDescriptor);
            return tokenHandler.WriteToken(token);
        }

        //public string ExtractUsername(string token)
        //{
        //    var tokenHandler = new JwtSecurityTokenHandler();
        //    var key = new SymmetricSecurityKey(_keyBytes);

        //    tokenHandler.ValidateToken(token, new TokenValidationParameters
        //    {
        //        ValidateIssuerSigningKey = true,
        //        IssuerSigningKey = key,
        //        ValidateIssuer = false,
        //        ValidateAudience = false,
        //        ClockSkew = TimeSpan.Zero
        //    }, out SecurityToken validatedToken);

        //    var jwtToken = (JwtSecurityToken)validatedToken;
        //    return jwtToken.Claims.First(c => c.Type == ClaimTypes.Name).Value;
        //}
        public string ExtractUsername(string token)
        {
            var tokenHandler = new JwtSecurityTokenHandler();
            var key = new SymmetricSecurityKey(_keyBytes);

            tokenHandler.ValidateToken(token, new TokenValidationParameters
            {
                ValidateIssuerSigningKey = true,
                IssuerSigningKey = key,
                ValidateIssuer = false,
                ValidateAudience = false,
                ClockSkew = TimeSpan.Zero
            }, out SecurityToken validatedToken);

            var jwtToken = (JwtSecurityToken)validatedToken;

            // Try ClaimTypes.Name first, fallback to "unique_name"
            var usernameClaim = jwtToken.Claims
                .FirstOrDefault(c => c.Type == ClaimTypes.Name || c.Type == "unique_name");

            if (usernameClaim == null)
                throw new InvalidOperationException("No username claim found in token");

            return usernameClaim.Value;
        }


        public bool ValidateToken(string token, string username)
        {
            try
            {
                var extractedUsername = ExtractUsername(token);
                return extractedUsername == username;
            }
            catch
            {
                return false;
            }
        }
    }
}
