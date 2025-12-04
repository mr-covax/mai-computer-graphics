#version 450

layout(location = 0) in vec3 vColor;
layout(location = 1) in vec3 vNormal;
layout(location = 2) in vec2 vUV;

layout(location = 0) out vec4 outColor;

void main()
{
    vec3 N = normalize(vNormal);
    vec3 L = normalize(vec3(0.3, 0.8, 0.5)); // направленный источник света

    float diffuse = max(dot(N, L), 0.0);

    // Немного ambient + diffuse
    vec3 color = vColor * (0.2 + 0.8 * diffuse);

    outColor = vec4(color, 1.0);
}
