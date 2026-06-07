const supabase = require('../config/supabase');
const { successResponse, errorResponse } = require('../utils/response');

exports.getAllCategories = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('object_type_categories')
      .select('*')
      .order('name', { ascending: true });
    if (error) throw error;
    return successResponse(res, 'Categories retrieved successfully', data);
  } catch (error) {
    return errorResponse(res, 'Failed to retrieve categories', error.message);
  }
};

exports.createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return errorResponse(res, 'Category name is required', null, 400);

    const { data, error } = await supabase
      .from('object_type_categories')
      .insert([{ name }])
      .select()
      .single();
    if (error) throw error;
    return successResponse(res, 'Category created successfully', data, 201);
  } catch (error) {
    return errorResponse(res, 'Failed to create category', error.message);
  }
};

exports.updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    if (!name) return errorResponse(res, 'Category name is required', null, 400);

    const { data, error } = await supabase
      .from('object_type_categories')
      .update({ name })
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    if (!data) return errorResponse(res, 'Category not found', null, 404);
    return successResponse(res, 'Category updated successfully', data);
  } catch (error) {
    return errorResponse(res, 'Failed to update category', error.message);
  }
};

exports.deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from('object_type_categories')
      .delete()
      .eq('id', id)
      .select();
    if (error) throw error;
    if (!data || data.length === 0) return errorResponse(res, 'Category not found', null, 404);
    return successResponse(res, 'Category deleted successfully', data[0]);
  } catch (error) {
    return errorResponse(res, 'Failed to delete category', error.message);
  }
};
