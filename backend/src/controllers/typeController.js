const supabase = require('../config/supabase');
const { successResponse, errorResponse } = require('../utils/response');

exports.getAllTypes = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('object_types')
      .select('*, category:object_type_categories(id, name)')
      .order('name', { ascending: true });
    if (error) throw error;
    return successResponse(res, 'Types retrieved successfully', data);
  } catch (error) {
    return errorResponse(res, 'Failed to retrieve types', error.message);
  }
};

exports.getTypeById = async (req, res) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from('object_types')
      .select('*, category:object_type_categories(id, name)')
      .eq('id', id)
      .single();
    if (error) throw error;
    if (!data) return errorResponse(res, 'Type not found', null, 404);
    return successResponse(res, 'Type retrieved successfully', data);
  } catch (error) {
    return errorResponse(res, 'Failed to retrieve type', error.message);
  }
};

exports.createType = async (req, res) => {
  try {
    const { name, icon, category_id } = req.body;
    if (!name) return errorResponse(res, 'Type name is required', null, 400);

    const { data, error } = await supabase
      .from('object_types')
      .insert([{ name, icon, category_id }])
      .select('*, category:object_type_categories(id, name)')
      .single();
    if (error) throw error;
    return successResponse(res, 'Type created successfully', data, 201);
  } catch (error) {
    return errorResponse(res, 'Failed to create type', error.message);
  }
};

exports.updateType = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, icon, category_id } = req.body;
    if (!name) return errorResponse(res, 'Type name is required', null, 400);

    const { data, error } = await supabase
      .from('object_types')
      .update({ name, icon, category_id })
      .eq('id', id)
      .select('*, category:object_type_categories(id, name)')
      .single();
    if (error) throw error;
    if (!data) return errorResponse(res, 'Type not found', null, 404);
    return successResponse(res, 'Type updated successfully', data);
  } catch (error) {
    return errorResponse(res, 'Failed to update type', error.message);
  }
};

exports.deleteType = async (req, res) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from('object_types')
      .delete()
      .eq('id', id)
      .select();
    if (error) throw error;
    if (!data || data.length === 0) return errorResponse(res, 'Type not found', null, 404);
    return successResponse(res, 'Type deleted successfully', data[0]);
  } catch (error) {
    return errorResponse(res, 'Failed to delete type', error.message);
  }
};
