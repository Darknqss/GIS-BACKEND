const supabase = require('../config/supabase');
const { successResponse, errorResponse } = require('../utils/response');

exports.getPhotosByObject = async (req, res) => {
  try {
    const { objectId } = req.params;
    const { data, error } = await supabase
      .from('object_photos')
      .select('*')
      .eq('object_id', objectId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return successResponse(res, 'Photos retrieved successfully', data);
  } catch (error) {
    return errorResponse(res, 'Failed to retrieve photos', error.message);
  }
};

exports.addPhotoToObject = async (req, res) => {
  try {
    const { objectId } = req.params;
    const { photo_url, caption, is_primary } = req.body;

    if (!photo_url) return errorResponse(res, 'Photo URL is required', null, 400);

    const { data: obj, error: objError } = await supabase
      .from('objects')
      .select('created_by')
      .eq('id', objectId)
      .single();

    if (objError || !obj) return errorResponse(res, 'Object not found', null, 404);

    if (req.user.role !== 'admin' && obj.created_by !== req.user.id) {
      return errorResponse(res, 'Not authorized to add photo to this object', null, 403);
    }

    const { data, error } = await supabase
      .from('object_photos')
      .insert([{
        object_id: objectId,
        uploaded_by: req.user.id,
        photo_url,
        caption,
        is_primary: is_primary || false
      }])
      .select()
      .single();

    if (error) throw error;
    return successResponse(res, 'Photo added successfully', data, 201);
  } catch (error) {
    return errorResponse(res, 'Failed to add photo', error.message);
  }
};

exports.deletePhoto = async (req, res) => {
  try {
    const { id } = req.params;

    const { data: photo, error: photoError } = await supabase
      .from('object_photos')
      .select('object_id')
      .eq('id', id)
      .single();

    if (photoError || !photo) return errorResponse(res, 'Photo not found', null, 404);

    const { data: obj, error: objError } = await supabase
      .from('objects')
      .select('created_by')
      .eq('id', photo.object_id)
      .single();

    if (objError || !obj) return errorResponse(res, 'Object not found', null, 404);

    if (req.user.role !== 'admin' && obj.created_by !== req.user.id) {
      return errorResponse(res, 'Not authorized to delete this photo', null, 403);
    }

    const { data, error } = await supabase
      .from('object_photos')
      .delete()
      .eq('id', id)
      .select();

    if (error) throw error;
    return successResponse(res, 'Photo deleted successfully', data[0]);
  } catch (error) {
    return errorResponse(res, 'Failed to delete photo', error.message);
  }
};
