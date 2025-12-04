#version 450

layout(location = 0) in vec3 inPosition;
layout(location = 1) in vec3 inNormal;
layout(location = 2) in vec2 inUV;
layout(location = 3) in vec3 inColor;

layout(location = 0) out vec3 vColor;
layout(location = 1) out vec3 vNormal;
layout(location = 2) out vec2 vUV;

layout(set = 0, binding = 0) uniform SceneData {
    mat4 view_projection;
} uScene;

layout(push_constant) uniform PushConstants {
    mat4 model;
    vec3 object_color;
    float time;
} pc;

void main()
{
    vec4 worldPos = pc.model * vec4(inPosition, 1.0);
    gl_Position   = uScene.view_projection * worldPos;

    // Матрица для нормалей (на простом примере можно взять верхние 3x3)
    vNormal = normalize(mat3(pc.model) * inNormal);

    // Цвет вершины * цвет объекта (через push-constant) — даёт градиент по объекту
    vColor = inColor * pc.object_color;
    vUV    = inUV;
}
