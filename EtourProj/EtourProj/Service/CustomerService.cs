using EtourProj.Models;
using EtourProj.Repository;
using EtourProj.Security;

namespace EtourProj.Service
{
    public class CustomerService : ICustomerService
    {
        private readonly EtourDbContext _context;
        private readonly JwtUtil _jwtUtil;

        public CustomerService(EtourDbContext context, JwtUtil jwtUtil)
        {
            _context = context;
            _jwtUtil = jwtUtil;
        }

        public List<Customer> GetAllCustomers()
        {
            return _context.Customers.ToList();
        }

        public Customer? GetCustomerById(int id)
        {
            return _context.Customers.FirstOrDefault(c => c.CustId == id);
        }

        public Customer CreateCustomer(Customer customer)
        {
            _context.Customers.Add(customer);
            _context.SaveChanges();
            return customer;
        }

        public Authentication GetLoggedInAuth(string token)
        {
            if (token.StartsWith("Bearer ", StringComparison.OrdinalIgnoreCase))
            {
                token = token.Substring(7);
            }

            var username = _jwtUtil.ExtractUsername(token);

            var auth = _context.Authentications
                .FirstOrDefault(a => a.Username == username);

            if (auth == null)
                throw new Exception("User not found");

            return auth;
        }
    }
}
