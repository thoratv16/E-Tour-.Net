using EtourProj.Models;

namespace EtourProj.Service
{
    public interface ICustomerService
    {
        List<Customer> GetAllCustomers();
        Customer? GetCustomerById(int id);
        Customer CreateCustomer(Customer customer);
        Authentication GetLoggedInAuth(string token);
    }
}
