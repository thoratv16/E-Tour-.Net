using Microsoft.EntityFrameworkCore;
using EtourProj.Models.EtourProject.Models;
using EtourProj.Models;

namespace EtourProj.Repository
{
    public class EtourDbContext : DbContext
    {
        public EtourDbContext(DbContextOptions<EtourDbContext> options) : base(options) { }

        public DbSet<CategoryMaster> CategoryMasters { get; set; }
        public DbSet<PackageMaster> PackageMasters { get; set; }
        public DbSet<ItineraryMaster> ItineraryMasters { get; set; }
        public DbSet<Departure> Departures { get; set; }
        public DbSet<CostMaster> CostMasters { get; set; }
        public DbSet<Authentication> Authentications { get; set; }
        public DbSet<Customer> Customers { get; set; }
        public DbSet<Passenger> Passengers { get; set; }
        public DbSet<BookingHeader> BookingHeaders { get; set; }
        public DbSet<PaymentStatus> PaymentStatuses { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            // Store enums as strings
            modelBuilder
                .Entity<Passenger>()
                .Property(p => p.PaxType)
                .HasConversion<string>();

            modelBuilder
                .Entity<PaymentStatus>()
                .Property(p => p.PaymentStatusEnum)
                .HasConversion<string>();

            // Relationships
            modelBuilder.Entity<CategoryMaster>()
                .HasMany(c => c.Packages)
                .WithOne(p => p.Category)
                .HasForeignKey(p => p.CtgMasterId);

            modelBuilder.Entity<PackageMaster>()
                .HasMany(p => p.Itineraries)
                .WithOne(i => i.PackageMaster)
                .HasForeignKey(i => i.PackageId);

            modelBuilder.Entity<PackageMaster>()
                .HasMany(p => p.Costs)
                .WithOne(c => c.PackageMaster)
                .HasForeignKey(c => c.PackageId);

            modelBuilder.Entity<PackageMaster>()
                .HasMany(p => p.Departures)
                .WithOne(d => d.PackageMaster)
                .HasForeignKey(d => d.PackageId);

            modelBuilder.Entity<PackageMaster>()
                .HasMany(p => p.Bookings)
                .WithOne(b => b.PackageMaster)
                .HasForeignKey(b => b.PackageId);

            modelBuilder.Entity<Authentication>()
                .HasMany(a => a.Customers)
                .WithOne(c => c.Authentication)
                .HasForeignKey(c => c.AuthId);

            modelBuilder.Entity<Customer>()
                .HasMany(c => c.Bookings)
                .WithOne(b => b.Customer)
                .HasForeignKey(b => b.CustId);

            modelBuilder.Entity<Customer>()
                .HasMany(c => c.Payments)
                .WithOne(p => p.Customer)
                .HasForeignKey(p => p.CustId);

            modelBuilder.Entity<Customer>()
                .HasMany(c => c.Passengers)
                .WithOne(p => p.Customer)
                .HasForeignKey(p => p.CustId);

            modelBuilder.Entity<BookingHeader>()
                .HasMany(b => b.Passengers)
                .WithOne(p => p.BookingHeader)
                .HasForeignKey(p => p.BookingId);

            modelBuilder.Entity<BookingHeader>()
                .HasMany(b => b.PaymentStatuses)
                .WithOne(ps => ps.Booking)
                .HasForeignKey(ps => ps.BookingId);

            modelBuilder.Entity<Departure>()
                .HasMany(d => d.Bookings)
                .WithOne(b => b.Departure)
                .HasForeignKey(b => b.DepartureId);
        }
    }
}
