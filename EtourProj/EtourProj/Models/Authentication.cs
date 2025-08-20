using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace EtourProj.Models
{
    [Table("authentication")]
    public class Authentication
    {
        [Key]
        [Column("auth_id")]
        public int AuthId { get; set; }

        [Required]
        [MaxLength(80)]
        [Column("username")]
        public string Username { get; set; }

        [Required]
        [Column("password")]
        public string Password { get; set; }

        [Required]
        [MaxLength(80)]
        [Column("cust_full_name")]
        public string CustFullName { get; set; }

        public ICollection<Customer>? Customers { get; set; }
    }
}
