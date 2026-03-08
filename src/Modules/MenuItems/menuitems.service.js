    import MenuItem from "./menuitems.model.js";
    export const createMenuItem = (data) => {
      return MenuItem.create(data);
    };

    export const getMenuItems = async (query) => {
      const {
        page = 1,
        limit,
        category,
        subCategory,
        available,
        search,
      } = query;

      const parsedPage = Math.max(parseInt(page, 10) || 1, 1);
      const parsedLimit = Math.max(parseInt(limit, 10) , 1);
      const skip = (parsedPage - 1) * parsedLimit;

      const filter = {};

      if (category) filter.category = category;
      if (subCategory) filter.subCategory = subCategory;
      if (available !== undefined) filter.available = available === "true";
      if (search) filter.name = { $regex: search, $options: "i" };

      const [items, total] = await Promise.all([
        MenuItem.find(filter)
          .populate("category subCategory")
          .sort({ createdAt: -1 })
          .skip(skip)
          .limit(parsedLimit),
        MenuItem.countDocuments(filter),
      ]);

      return {
        items,
        pagination: {
          total,
          page: parsedPage,
          limit: parsedLimit,
          totalPages: Math.ceil(total / parsedLimit) || 1,
        },
      };
    };

    export const getMenuItemById = (id) => {
      return MenuItem.findById(id).populate("category subCategory");
    };

    export const updateMenuItem = (id, data) => {
      return MenuItem.findByIdAndUpdate(id, data, { new: true });
    };

    export const deleteMenuItem = (id) => {
      return MenuItem.findByIdAndDelete(id);
    };
