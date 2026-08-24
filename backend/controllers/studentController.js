const supabase = require('../config/supabase');
const { success, error } = require('../utils/response');

// POST /api/students
async function createStudent(req, res, next) {
  try {
    const { name, email, education, linkedin_raw_text, github_url, user_id } = req.body;

    if (!name) {
      return error(res, 'name is required', 400);
    }

    const payload = { name, email, education, linkedin_raw_text, github_url };
    if (user_id) payload.user_id = user_id;

    const { data, error: insertError } = await supabase
      .from('students')
      .insert([payload])
      .select()
      .single();

    if (insertError) return error(res, insertError.message, 400);

    return success(res, data, 201);
  } catch (err) {
    next(err);
  }
}
// GET /api/students
async function getStudents(req, res, next) {
  try {
    const { data, error: fetchError } = await supabase
      .from('students')
      .select('*');

    if (fetchError) {
      return error(res, fetchError.message, 500);
    }

    return success(res, data);
  } catch (err) {
    next(err);
  }
}
// GET /api/students/:id
async function getStudent(req, res, next) {
  try {
    const { id } = req.params;

    const { data, error: fetchError } = await supabase
      .from('students')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (fetchError) return error(res, fetchError.message, 500);
    if (!data) return error(res, 'Student not found', 404);

    return success(res, data);
  } catch (err) {
    next(err);
  }
}

// PUT /api/students/:id
async function updateStudent(req, res, next) {
  try {
    const { id } = req.params;
    const allowedFields = ['name', 'email', 'education', 'linkedin_raw_text', 'github_url'];
    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    }

    if (Object.keys(updates).length === 0) {
      return error(res, 'No valid fields provided to update', 400);
    }

    const { data, error: updateError } = await supabase
      .from('students')
      .update(updates)
      .eq('id', id)
      .select()
      .maybeSingle();

    if (updateError) return error(res, updateError.message, 400);
    if (!data) return error(res, 'Student not found', 404);

    return success(res, data);
  } catch (err) {
    next(err);
  }
}

// GET /api/students/:id/skills
async function getStudentSkills(req, res, next) {
  try {
    const { id } = req.params;

    const { data, error: fetchError } = await supabase
      .from('student_skills')
      .select('skill_id, skills(id, name)')
      .eq('student_id', id);

    if (fetchError) return error(res, fetchError.message, 500);

    const skills = (data || []).map((row) => row.skills);
    return success(res, skills);
  } catch (err) {
    next(err);
  }
}

// POST /api/students/:id/skills   body: { skill_id }
async function addStudentSkill(req, res, next) {
  try {
    const { id } = req.params;
    const { skill_id } = req.body;

    if (!skill_id) return error(res, 'skill_id is required', 400);

    const { data, error: insertError } = await supabase
      .from('student_skills')
      .insert([{ student_id: id, skill_id }])
      .select();

    if (insertError) return error(res, insertError.message, 400);

    return success(res, data, 201);
  } catch (err) {
    next(err);
  }
}

// DELETE /api/students/:id/skills/:skillId
async function removeStudentSkill(req, res, next) {
  try {
    const { id, skillId } = req.params;

    const { error: deleteError } = await supabase
      .from('student_skills')
      .delete()
      .eq('student_id', id)
      .eq('skill_id', skillId);

    if (deleteError) return error(res, deleteError.message, 400);

    return success(res, { message: 'Skill removed from student' });
  } catch (err) {
    next(err);
  }
}

// GET /api/students/:id/projects
async function getStudentProjects(req, res, next) {
  try {
    const { id } = req.params;

    const { data, error: fetchError } = await supabase
      .from('projects')
      .select('*')
      .eq('student_id', id);

    if (fetchError) return error(res, fetchError.message, 500);

    return success(res, data);
  } catch (err) {
    next(err);
  }
}

// POST /api/students/:id/projects
async function addStudentProject(req, res, next) {
  try {
    const { id } = req.params;
    const { name, description, tech_stack, url } = req.body;

    if (!name) return error(res, 'name is required', 400);

    const { data, error: insertError } = await supabase
      .from('projects')
      .insert([{ student_id: id, name, description, tech_stack, url }])
      .select()
      .single();

    if (insertError) return error(res, insertError.message, 400);

    return success(res, data, 201);
  } catch (err) {
    next(err);
  }
}

// PUT /api/students/:id/projects/:projectId
async function updateStudentProject(req, res, next) {
  try {
    const { projectId } = req.params;
    const allowedFields = ['name', 'description', 'tech_stack', 'url'];
    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    }

    if (Object.keys(updates).length === 0) {
      return error(res, 'No valid fields provided to update', 400);
    }

    const { data, error: updateError } = await supabase
      .from('projects')
      .update(updates)
      .eq('id', projectId)
      .select()
      .maybeSingle();

    if (updateError) return error(res, updateError.message, 400);
    if (!data) return error(res, 'Project not found', 404);

    return success(res, data);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createStudent,
  getStudents,
  getStudent,
  updateStudent,
  getStudentSkills,
  addStudentSkill,
  removeStudentSkill,
  getStudentProjects,
  addStudentProject,
  updateStudentProject,
};
