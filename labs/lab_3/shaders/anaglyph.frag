#version 450

layout (location = 0) in vec3 f_position;
layout (location = 1) in vec3 f_normal;
layout (location = 2) in vec2 f_uv;
layout (location = 3) in vec2 f_ndc;

layout (location = 0) out vec4 final_color;

layout (binding = 1, std140) uniform ModelUniforms {
    mat4 model;
    vec3 albedo_color;
    float use_texture;
    int  texture_index;
};

layout (binding = 2) uniform sampler2D textures[8];

void main() {
    vec3 base_color;

    if (use_texture > 0.5) {
        // Базовые UV
        vec2 uv = f_uv;

        // Сила "3D" эффекта. Можно поиграть значением.
        // Модулируем по NDC.x: к краям сильнее, в центре слабее.
        float strength = 0.1;          // глобальная сила эффекта
        float disparity = strength * f_ndc.x;

        // Сдвиги для каналов
        vec2 offset_r = vec2(-disparity, 0.0); // красный чуть влево
        vec2 offset_g = vec2( 0.0,       0.0); // зелёный по центру
        vec2 offset_b = vec2( disparity, 0.0); // синий чуть вправо

        vec3 sample_r = texture(textures[texture_index], uv + offset_r).rgb;
        vec3 sample_g = texture(textures[texture_index], uv + offset_g).rgb;
        vec3 sample_b = texture(textures[texture_index], uv + offset_b).rgb;

        // Собираем "анаглиф": R из первой выборки, G из второй, B из третьей
        base_color = vec3(sample_r.r, sample_g.g, sample_b.b);
    } else {
        // Нет текстуры — просто базовый цвет
        base_color = albedo_color;
    }

    final_color = vec4(base_color, 1.0);
}
