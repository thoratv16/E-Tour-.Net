using EtourProj.Models;
using EtourProj.Service;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace EtourProj.Controllers
{
    [Route("api/customers")]
    [ApiController]
    [Authorize]
    public class CustomerController : ControllerBase
    {
        private readonly ICustomerService _customerService;

        public CustomerController(ICustomerService customerService)
        {
            _customerService = customerService;
        }

        [HttpGet]
        public ActionResult<List<Customer>> GetAllCustomers()
        {
            return Ok(_customerService.GetAllCustomers());
        }

        [HttpGet("{id}")]
        public ActionResult<Customer> GetCustomerById(int id)
        {
            var customer = _customerService.GetCustomerById(id);

            if (customer == null)
                return NotFound($"Customer not found with id {id}");

            return Ok(customer);
        }

        [HttpPost]
        public ActionResult<Customer> CreateCustomer(
            [FromHeader(Name = "Authorization")] string token,
            [FromBody] Customer createCust)
        {
            var auth = _customerService.GetLoggedInAuth(token);
            createCust.Authentication = auth;
            createCust.CustCreatedAt = DateTime.UtcNow;

            var savedCustomer = _customerService.CreateCustomer(createCust);
            return CreatedAtAction(nameof(GetCustomerById), new { id = savedCustomer.CustId }, savedCustomer);
        }
    }
}
