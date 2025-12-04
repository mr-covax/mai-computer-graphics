#version 450

layout (location = 0) in vec3 v_position;
layout (location = 1) in vec3 v_normal;
layout (location = 2) in vec2 v_uv;

layout (location = 0) out vec3 f_position;
layout (location = 1) out vec3 f_normal;
layout (location = 2) out vec2 f_uv;
// NDC-координаты для "3D без очков" эффекта
layout (location = 3) out vec2 f_ndc;

layout (binding = 0, std140) uniform SceneUniforms {
    mat4 view_projection;
};

layout (binding = 1, std140) uniform ModelUniforms {
    mat4 model;
    vec3 albedo_color;
    float use_texture;
    int  texture_index;
};

void main() {
    vec4 position = model * vec4(v_position, 1.0);
    vec4 normal   = model * vec4(v_normal,   0.0);

    vec4 clip_pos = view_projection * position;
    gl_Position   = clip_pos;

    f_position = position.xyz;
    f_normal   = normal.xyz;
    f_uv       = v_uv;

    // Переводим в NDC [-1; 1] для экрана
    f_ndc = clip_pos.xy / clip_pos.w;
}
