const AppDataSource = require("../config/database");
const HomepageSection = require("../entities/HomepageSection");

const homepageRepository = AppDataSource.getRepository(HomepageSection);

exports.getSection = async (req, res) => {
  try {
    const { section } = req.params;

    const data = await homepageRepository.findOne({
      where: { section },
    });

    if (!data) {
      return res.status(404).json({
        message: "Section not found",
      });
    }

    // If Shop The Look, also return selected products
    if (section === "shop") {
      const productRepo = AppDataSource.getRepository("Product");

      const productIds = data.data.productIds || [];

      const products = [];

      for (const id of productIds) {
        const product = await productRepo.findOne({
          where: { id },
          relations: {
            category: true,
          },
        });

        if (product) {
          products.push(product);
        }
      }

      data.data.products = products;
    }

    res.json(data);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

// Update/Create section
exports.updateSection = async (req, res) => {
  try {
    const { section } = req.params;

    const { data } = req.body;

    let homepageSection = await homepageRepository.findOne({
      where: { section },
    });

    if (!homepageSection) {
      homepageSection = homepageRepository.create({
        section,
        data,
      });
    } else {
      homepageSection.data = data;
    }

    await homepageRepository.save(homepageSection);

    res.json({
      message: "Homepage updated successfully",
      homepageSection,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Server Error",
    });
  }
};
