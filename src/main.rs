use anyhow::{Context, Result};
use librawssg::config::loader::YamlConfigLoader;
use librawssg::markdown::PulldownMarkdown;
use librawssg::config::ConfigLoader;
use librawssg::site::builders::site_builder::SiteBuilder;
use librawssg::site::TeraRenderer;
use librawssg::RawssgConfig;
use std::fs;
use std::path::Path;

fn load_templates(renderer: &mut TeraRenderer, templates_dir: &Path) -> Result<()> {
    for entry in fs::read_dir(templates_dir)? {
        let entry = entry?;
        let path = entry.path();
        if path.is_file() {
            let name = path
                .strip_prefix(templates_dir)
                .unwrap()
                .to_string_lossy()
                .to_string();
            let content = fs::read_to_string(&path)?;
            renderer
                .add_raw_template(&name, &content)
                .with_context(|| format!("Gagal menambahkan template {}", name))?;
            println!("Template terdaftar: {}", name);
        }
    }
    Ok(())
}

fn main() -> Result<()> {
    let config: RawssgConfig = YamlConfigLoader::new("config.yml")
        .load()
        .context("Gagal memuat config.yml")?;

    let mut renderer = TeraRenderer::new();
    load_templates(&mut renderer, Path::new(&config.build.templates_dir))?;

    let md_renderer = PulldownMarkdown;

    let site = SiteBuilder::new()
        .config(config)
        .with_markdown_renderer(Box::new(md_renderer))
        .with_template_renderer(Box::new(renderer))
        .build()
        .context("Gagal membangun site")?;

    site.generate().context("Gagal menghasilkan site")?;

    println!("Situs berhasil dihasilkan di folder 'dist/'");
    Ok(())
}
