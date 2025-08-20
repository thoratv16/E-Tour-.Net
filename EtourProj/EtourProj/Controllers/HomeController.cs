    using EtourProj.Models.EtourProject.Models;
    using EtourProj.Models;
    using EtourProj.Service;
    using Microsoft.AspNetCore.Http;
    using Microsoft.AspNetCore.Mvc;
    using System.Collections.Generic;
    using System.Linq;
    using System.Threading.Tasks;
    using Microsoft.EntityFrameworkCore;
using EtourProj.DTO;

    namespace EtourProj.Controllers
    {
        [ApiController]
        [Route("api")]
        public class HomeController : ControllerBase
        {
            private readonly ICategoryService _categoryService;
            private readonly IPackageService _packageService;
            private readonly IItineraryService _itineraryService;

            public HomeController(
                ICategoryService categoryService,
                IPackageService packageService,
                IItineraryService itineraryService)
            {
                _categoryService = categoryService;
                _packageService = packageService;
                _itineraryService = itineraryService;
            }

            // 1. root categories
            [HttpGet("categories")]
            public async Task<ActionResult<List<CategoryMaster>>> GetRootCategories()
            {
                var categories = await _categoryService.GetRootCategoriesAsync();
                return Ok(categories);
            }

            // 2. subcategories of a parent category name (parentName)
            [HttpGet("categories/{parentName}")]
            public async Task<ActionResult<List<CategoryMaster>>> GetSubcategories(string parentName)
            {
                var subcategories = await _categoryService.GetSubcategoriesAsync(parentName);
                return Ok(subcategories);
            }

            // 3. packages under a (sub)category including itineraries
            [HttpGet("cat/{ctgId}")]
            public async Task<ActionResult<List<PackageMaster>>> GetPackagesByCategory(string ctgId)
            {
                var ctgMasterId = await _categoryService.GetCategoryMasterIdByCtgIdAsync(ctgId);
                var packages = await _packageService.GetPackagesWithItinerariesByCategoryAsync(ctgMasterId);
                return Ok(packages);
            }

            // 4. special categories → directly packages (with itineraries)
            [HttpGet("categories/special/packages")]
            public async Task<ActionResult<List<PackageMaster>>> GetSpecialCategoryPackages()
            {
                var specials = await _categoryService.GetSpecialCategoriesAsync();

                var allPackages = new List<PackageMaster>();
                foreach (var cat in specials)
                {
                    var packages = await _packageService.GetPackagesWithItinerariesByCategoryAsync(cat.CtgMasterId);
                    allPackages.AddRange(packages);
                }

                return Ok(allPackages);
            }

        // 5. specific package itinerary
        //[HttpGet("{ctgId}/{packageId}")]
        //public async Task<ActionResult<List<ItineraryMaster>>> GetItinerary(string ctgId, int packageId)
        //{
        //    var itinerary = await _itineraryService.GetItinerariesByPackageAsync(packageId);
        //    return Ok(itinerary);
        //}

        [HttpGet("{ctgId}/{packageId}")]
        public async Task<ActionResult<List<ItineraryMasterDto>>> GetItinerary(string ctgId, int packageId)
        {
            var itinerary = await _itineraryService.GetItinerariesByPackageAsync(packageId);
            return Ok(itinerary);
        }


        // 6. package detail including itinerary
        [HttpGet("packages/{packageId}")]
            public async Task<ActionResult<PackageMaster>> GetPackageDetail(int packageId)
            {
                var pkg = await _packageService.GetPackageWithItineraryByIdAsync(packageId);
                return Ok(pkg);
            }
        }
    }
