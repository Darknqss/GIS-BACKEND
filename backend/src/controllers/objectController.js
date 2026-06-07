const supabase = require('../config/supabase');
const { successResponse, errorResponse } = require('../utils/response');

exports.getAllObjects = async (req, res) => {
  try {
    let { q, type_id, price_range, status, limit = 10, page = 1 } = req.query;
    
    let query = supabase
      .from('objects')
      .select('*, type:object_types(*, category:object_type_categories(*))', { count: 'exact' });

    if (req.user && req.user.role === 'admin') {
      if (status) query = query.eq('status', status);
    } else {
      query = query.eq('status', 'approved');
    }

    if (q) query = query.or(`name.ilike.%${q}%,address.ilike.%${q}%`);
    if (type_id) query = query.eq('type_id', type_id);
    if (price_range) query = query.ilike('price_range', `%${price_range}%`);

    const limitNum = parseInt(limit);
    const pageNum = parseInt(page);
    const from = (pageNum - 1) * limitNum;
    const to = from + limitNum - 1;

    query = query.range(from, to).order('created_at', { ascending: false });

    const { data, error, count } = await query;
    if (error) throw error;

    return res.status(200).json({
      success: true,
      message: 'Objects retrieved successfully',
      data,
      meta: {
        total: count,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(count / limitNum)
      }
    });
  } catch (error) {
    return errorResponse(res, 'Failed to retrieve objects', error.message);
  }
};

exports.getObjectById = async (req, res) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from('objects')
      .select('*, type:object_types(*, category:object_type_categories(*))')
      .eq('id', id)
      .single();

    if (error) throw error;
    if (!data) return errorResponse(res, 'Object not found', null, 404);

    if (!req.user || req.user.role !== 'admin') {
      if (data.status !== 'approved') {
        if (!req.user || data.created_by !== req.user.id) {
           return errorResponse(res, 'Object not found or not approved', null, 404);
        }
      }
    }

    return successResponse(res, 'Object retrieved successfully', data);
  } catch (error) {
    return errorResponse(res, 'Failed to retrieve object', error.message);
  }
};

exports.createObject = async (req, res) => {
  try {
    const {
      name, type_id, address, latitude, longitude,
      description, opening_hours, price_range, service_signature,
      phone, instagram, facilities
    } = req.body;

    if (!name) return errorResponse(res, 'Name is required', null, 400);
    if (latitude < -90 || latitude > 90) return errorResponse(res, 'Invalid latitude', null, 400);
    if (longitude < -180 || longitude > 180) return errorResponse(res, 'Invalid longitude', null, 400);

    const { data, error } = await supabase
      .from('objects')
      .insert([{
        name, type_id, address, latitude, longitude,
        description, opening_hours, price_range, service_signature,
        phone, instagram, facilities,
        status: 'pending',
        created_by: req.user.id
      }])
      .select()
      .single();

    if (error) throw error;
    return successResponse(res, 'Object created successfully, waiting for admin approval', data, 201);
  } catch (error) {
    return errorResponse(res, 'Failed to create object', error.message);
  }
};

exports.updateObject = async (req, res) => {
  try {
    const { id } = req.params;
    const { data: obj, error: objError } = await supabase
      .from('objects')
      .select('*')
      .eq('id', id)
      .single();

    if (objError || !obj) return errorResponse(res, 'Object not found', null, 404);

    if (req.user.role !== 'admin') {
      if (obj.created_by !== req.user.id) return errorResponse(res, 'Not authorized to update this object', null, 403);
      if (obj.status === 'approved') return errorResponse(res, 'Cannot update approved object', null, 400);
    }

    const { status, approved_by, approved_at, created_by, created_at, ...updateData } = req.body;
    
    if (updateData.latitude && (updateData.latitude < -90 || updateData.latitude > 90)) {
      return errorResponse(res, 'Invalid latitude', null, 400);
    }
    if (updateData.longitude && (updateData.longitude < -180 || updateData.longitude > 180)) {
      return errorResponse(res, 'Invalid longitude', null, 400);
    }

    updateData.updated_at = new Date();

    const { data, error } = await supabase
      .from('objects')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return successResponse(res, 'Object updated successfully', data);
  } catch (error) {
    return errorResponse(res, 'Failed to update object', error.message);
  }
};

exports.deleteObject = async (req, res) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from('objects')
      .delete()
      .eq('id', id)
      .select();

    if (error) throw error;
    if (!data || data.length === 0) return errorResponse(res, 'Object not found', null, 404);

    return successResponse(res, 'Object deleted successfully', data[0]);
  } catch (error) {
    return errorResponse(res, 'Failed to delete object', error.message);
  }
};

exports.getMyObjects = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('objects')
      .select('*, type:object_types(*, category:object_type_categories(*))')
      .eq('created_by', req.user.id)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return successResponse(res, 'My objects retrieved successfully', data);
  } catch (error) {
    return errorResponse(res, 'Failed to retrieve your objects', error.message);
  }
};

exports.getAdminObjects = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('objects')
      .select('*, type:object_types(*, category:object_type_categories(*))')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return successResponse(res, 'All objects retrieved successfully', data);
  } catch (error) {
    return errorResponse(res, 'Failed to retrieve all objects', error.message);
  }
};

exports.approveObject = async (req, res) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from('objects')
      .update({
        status: 'approved',
        approved_by: req.user.id,
        approved_at: new Date()
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    if (!data) return errorResponse(res, 'Object not found', null, 404);

    return successResponse(res, 'Object approved successfully', data);
  } catch (error) {
    return errorResponse(res, 'Failed to approve object', error.message);
  }
};

exports.rejectObject = async (req, res) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from('objects')
      .update({ status: 'rejected' })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    if (!data) return errorResponse(res, 'Object not found', null, 404);

    return successResponse(res, 'Object rejected successfully', data);
  } catch (error) {
    return errorResponse(res, 'Failed to reject object', error.message);
  }
};
